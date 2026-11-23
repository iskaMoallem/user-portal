import { useEffect, useState } from 'react';
import { fetchItemsByUserId, createItem, updateItemFields } from '../api/resourceApi';
import useCurrentUser from './useCurrentUser';

function replaceItemById(items, updatedItem) {
  return items.map((item) => (item.id === updatedItem.id ? updatedItem : item));
}

function useUserResource(resourceName) {
  const { currentUser } = useCurrentUser();
  const [items, setItems] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [errorMessage, setErrorMessage] = useState('');
  const [lockedItemIds, setLockedItemIds] = useState([]);

  async function loadUserItems() {
    try {
      const userItems = await fetchItemsByUserId(resourceName, currentUser.id);
      setItems(userItems);
    } catch (error) {
      setErrorMessage(error.message);
    } finally {
      setIsLoading(false);
    }
  }

  useEffect(() => {
    loadUserItems();
  }, [resourceName]);

  function lockItem(itemId) {
    setLockedItemIds((previousIds) => [...previousIds, itemId]);
  }

  function unlockItem(itemId) {
    setLockedItemIds((previousIds) => previousIds.filter((lockedId) => lockedId !== itemId));
  }

  function isItemLocked(itemId) {
    return lockedItemIds.includes(itemId);
  }

  async function runRequest(sendRequest) {
    setErrorMessage('');
    try {
      await sendRequest();
      return true;
    } catch (error) {
      setErrorMessage(error.message);
      return false;
    }
  }

  async function runLockedItemRequest(itemId, sendRequest) {
    lockItem(itemId);
    try {
      return await runRequest(sendRequest);
    } finally {
      unlockItem(itemId);
    }
  }

  function addItem(newItemFields) {
    return runRequest(async () => {
      const createdItem = await createItem(resourceName, { ...newItemFields, userId: currentUser.id });
      setItems((previousItems) => [...previousItems, createdItem]);
    });
  }

  function updateItem(itemId, changedFields) {
    return runLockedItemRequest(itemId, async () => {
      const updatedItem = await updateItemFields(resourceName, itemId, changedFields);
      setItems((previousItems) => replaceItemById(previousItems, updatedItem));
    });
  }

  return { items, isLoading, errorMessage, isItemLocked, addItem, updateItem };
}

export default useUserResource;
