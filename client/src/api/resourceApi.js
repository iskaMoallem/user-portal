import apiRequest from './apiRequest';

const PAGE_SORT_FIELD = 'id';
const PAGE_SORT_ORDER = 'asc';

function buildResourcePath(resourceName) {
  return `/${resourceName}`;
}

function buildItemPath(resourceName, itemId) {
  return `${buildResourcePath(resourceName)}/${itemId}`;
}

function buildQueryPath(resourceName, queryParams) {
  const queryString = new URLSearchParams(queryParams).toString();
  return `${buildResourcePath(resourceName)}?${queryString}`;
}

function buildPageQueryParams(fieldName, fieldValue, startFromId, itemsCount) {
  return {
    [fieldName]: fieldValue,
    id_gte: startFromId,
    _sort: PAGE_SORT_FIELD,
    _order: PAGE_SORT_ORDER,
    _limit: itemsCount,
  };
}

function fetchAllItems(resourceName) {
  return apiRequest('GET', buildResourcePath(resourceName));
}

function fetchItemsByField(resourceName, fieldName, fieldValue) {
  return apiRequest('GET', buildQueryPath(resourceName, { [fieldName]: fieldValue }));
}

function fetchItemsPage(resourceName, fieldName, fieldValue, startFromId, itemsCount) {
  const pageQueryParams = buildPageQueryParams(fieldName, fieldValue, startFromId, itemsCount);
  return apiRequest('GET', buildQueryPath(resourceName, pageQueryParams));
}

function createItem(resourceName, newItem) {
  return apiRequest('POST', buildResourcePath(resourceName), newItem);
}

function updateItemFields(resourceName, itemId, changedFields) {
  return apiRequest('PATCH', buildItemPath(resourceName, itemId), changedFields);
}

function deleteItem(resourceName, itemId) {
  return apiRequest('DELETE', buildItemPath(resourceName, itemId));
}

export {
  fetchAllItems,
  fetchItemsByField,
  fetchItemsPage,
  createItem,
  updateItemFields,
  deleteItem,
};
