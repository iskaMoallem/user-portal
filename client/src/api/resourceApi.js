import apiRequest from './apiRequest';

function buildResourcePath(resourceName) {
  return `/${resourceName}`;
}

function buildItemPath(resourceName, itemId) {
  return `${buildResourcePath(resourceName)}/${itemId}`;
}

function buildFieldFilterQuery(fieldName, fieldValue) {
  return new URLSearchParams({ [fieldName]: fieldValue }).toString();
}

function fetchAllItems(resourceName) {
  return apiRequest('GET', buildResourcePath(resourceName));
}

function fetchItemsByField(resourceName, fieldName, fieldValue) {
  const filterQuery = buildFieldFilterQuery(fieldName, fieldValue);
  return apiRequest('GET', `${buildResourcePath(resourceName)}?${filterQuery}`);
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
  createItem,
  updateItemFields,
  deleteItem,
};
