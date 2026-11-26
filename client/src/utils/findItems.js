function findItemById(items, itemId) {
  return items.find((item) => String(item.id) === String(itemId));
}

function isItemOwnedByUser(item, currentUser) {
  return String(item.userId) === String(currentUser.id);
}

function getItemsOwnedByUser(items, currentUser) {
  return items.filter((item) => isItemOwnedByUser(item, currentUser));
}

export { findItemById, isItemOwnedByUser, getItemsOwnedByUser };
