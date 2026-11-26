import { useEffect, useState } from 'react';
import {
  fetchAllItems,
  fetchItemsByField,
  fetchItemsPage,
  createItem,
  updateItemFields,
  deleteItem,
} from '../api/resourceApi';
import { pickFields, pickChangedFields } from '../utils/pickFields';
import splitFetchedPage from '../utils/splitFetchedPage';
import getNextPageStartId from '../utils/getNextPageStartId';

const CHANGE_NOT_ALLOWED_MESSAGE = 'אין לך הרשאה לשנות את הפריט הזה';
const NO_EDITABLE_FIELDS = [];
const NO_LOADED_ITEMS = [];

function allowEveryItem() {
  return true;
}

function fetchCollectionItems(resourceName, filterField, filterValue) {
  if (filterField === undefined) {
    return fetchAllItems(resourceName);
  }
  return fetchItemsByField(resourceName, filterField, filterValue);
}

function findItemById(items, itemId) {
  return items.find((item) => item.id === itemId);
}

function hasNoFields(fields) {
  return Object.keys(fields).length === 0;
}

function findChangedEditableFields(item, requestedFields, editableFields) {
  const editableRequestedFields = pickFields(requestedFields, editableFields);
  return pickChangedFields(item, editableRequestedFields);
}

function replaceItemById(items, updatedItem) {
  return items.map((item) => (item.id === updatedItem.id ? updatedItem : item));
}

function removeItemById(items, itemId) {
  return items.filter((item) => item.id !== itemId);
}

function appendItems(items, newItems) {
  return [...items, ...newItems];
}

function useItemsCollection(
  resourceName,
  {
    filterField,
    filterValue,
    editableFields = NO_EDITABLE_FIELDS,
    canChangeItem = allowEveryItem,
    shouldLoad = true,
    pageSize,
  } = {},
) {
  const [items, setItems] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [errorMessage, setErrorMessage] = useState('');
  const [hasLoadingFailed, setHasLoadingFailed] = useState(false);
  const [lockedItemIds, setLockedItemIds] = useState([]);
  const [hasMoreItems, setHasMoreItems] = useState(false);
  const [isLoadingNextPage, setIsLoadingNextPage] = useState(false);

  const isPaged = pageSize !== undefined;

  async function fetchPageFrom(startFromId) {
    const fetchedItems = await fetchItemsPage(
      resourceName,
      filterField,
      filterValue,
      startFromId,
      pageSize + 1,
    );
    return splitFetchedPage(fetchedItems, pageSize);
  }

  async function fetchFirstItems() {
    if (isPaged) {
      return fetchPageFrom(getNextPageStartId(NO_LOADED_ITEMS));
    }
    const allItems = await fetchCollectionItems(resourceName, filterField, filterValue);
    return { pageItems: allItems, hasMoreItems: false };
  }

  async function loadItems() {
    setIsLoading(true);
    setHasLoadingFailed(false);
    setErrorMessage('');
    try {
      const firstItems = await fetchFirstItems();
      setItems(firstItems.pageItems);
      setHasMoreItems(firstItems.hasMoreItems);
    } catch (error) {
      setErrorMessage(error.message);
      setHasLoadingFailed(true);
    } finally {
      setIsLoading(false);
    }
  }

  function clearItems() {
    setItems([]);
    setIsLoading(true);
    setErrorMessage('');
    setHasLoadingFailed(false);
    setHasMoreItems(false);
  }

  useEffect(() => {
    if (shouldLoad) {
      loadItems();
    } else {
      clearItems();
    }
  }, [resourceName, filterField, filterValue, shouldLoad, pageSize]);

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

  function rejectChange() {
    setErrorMessage(CHANGE_NOT_ALLOWED_MESSAGE);
    return false;
  }

  async function runPermittedItemRequest(itemId, sendRequest) {
    const item = findItemById(items, itemId);
    if (!item || !canChangeItem(item)) {
      return rejectChange();
    }
    return runLockedItemRequest(itemId, sendRequest);
  }

  async function loadNextPage() {
    const startFromId = getNextPageStartId(items);
    setIsLoadingNextPage(true);
    try {
      return await runRequest(async () => {
        const nextPage = await fetchPageFrom(startFromId);
        setItems((previousItems) => appendItems(previousItems, nextPage.pageItems));
        setHasMoreItems(nextPage.hasMoreItems);
      });
    } finally {
      setIsLoadingNextPage(false);
    }
  }

  function addCreatedItem(createdItem) {
    if (hasMoreItems) {
      return;
    }
    setItems((previousItems) => appendItems(previousItems, [createdItem]));
  }

  function addItem(newItem) {
    return runRequest(async () => {
      const createdItem = await createItem(resourceName, newItem);
      addCreatedItem(createdItem);
    });
  }

  async function updateItem(itemId, requestedFields) {
    const item = findItemById(items, itemId);
    if (!item) {
      return rejectChange();
    }
    const changedFields = findChangedEditableFields(item, requestedFields, editableFields);
    if (hasNoFields(changedFields)) {
      return true;
    }
    return runPermittedItemRequest(itemId, async () => {
      const updatedItem = await updateItemFields(resourceName, itemId, changedFields);
      setItems((previousItems) => replaceItemById(previousItems, updatedItem));
    });
  }

  function removeItem(itemId) {
    return runPermittedItemRequest(itemId, async () => {
      await deleteItem(resourceName, itemId);
      setItems((previousItems) => removeItemById(previousItems, itemId));
    });
  }

  return {
    items,
    isLoading,
    hasLoadingFailed,
    errorMessage,
    reloadItems: loadItems,
    hasMoreItems,
    isLoadingNextPage,
    loadNextPage,
    isItemLocked,
    addItem,
    updateItem,
    removeItem,
  };
}

export default useItemsCollection;
