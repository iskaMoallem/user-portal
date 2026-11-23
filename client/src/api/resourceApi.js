import apiRequest from './apiRequest';

function buildResourcePath(resourceName) {
  return `/${resourceName}`;
}

function buildItemPath(resourceName, itemId) {
  return `${buildResourcePath(resourceName)}/${itemId}`;
}

function fetchItemsByUserId(resourceName, userId) {
  return apiRequest('GET', `${buildResourcePath(resourceName)}?userId=${userId}`);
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

export { fetchItemsByUserId, createItem, updateItemFields, deleteItem };
