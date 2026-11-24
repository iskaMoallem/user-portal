import { useEffect, useState } from 'react';
import { fetchItemsByUserId, createItem, updateItemFields, deleteItem } from '../api/resourceApi';
import { pickFields, pickChangedFields } from '../utils/pickFields';
import useCurrentUser from './useCurrentUser';

function findItemById(items, itemId) {
  return items.find((item) => item.id === itemId);
}

function hasNoFields(fields) {
  return Object.keys(fields).length === 0;
}

function replaceItemById(items, updatedItem) {
  return items.map((item) => (item.id === updatedItem.id ? updatedItem : item));
}

function removeItemById(items, itemId) {
  return items.filter((item) => item.id !== itemId);
}

function useUserResource(resourceName, editableFields) {
  const { currentUser } = useCurrentUser();
  const [items, setItems] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [errorMessage, setErrorMessage] = useState('');
  const [hasLoadingFailed, setHasLoadingFailed] = useState(false);
  const [lockedItemIds, setLockedItemIds] = useState([]);

  async function loadUserItems() {
    try {
      const userItems = await fetchItemsByUserId(resourceName, currentUser.id);
      setItems(userItems);
    } catch (error) {
      setErrorMessage(error.message);
      setHasLoadingFailed(true);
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

  async function updateItem(itemId, requestedFields) {
    const allowedFields = pickFields(requestedFields, editableFields);
    const changedFields = pickChangedFields(findItemById(items, itemId), allowedFields);
    if (hasNoFields(changedFields)) {
      return true;
    }
    return runLockedItemRequest(itemId, async () => {
      const updatedItem = await updateItemFields(resourceName, itemId, changedFields);
      setItems((previousItems) => replaceItemById(previousItems, updatedItem));
    });
  }

  function removeItem(itemId) {
    return runLockedItemRequest(itemId, async () => {
      await deleteItem(resourceName, itemId);
      setItems((previousItems) => removeItemById(previousItems, itemId));
    });
  }

  return {
    items,
    isLoading,
    hasLoadingFailed,
    errorMessage,
    isItemLocked,
    addItem,
    updateItem,
    removeItem,
  };
}

export default useUserResource;
