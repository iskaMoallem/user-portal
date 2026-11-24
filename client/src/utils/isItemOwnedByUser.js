function isItemOwnedByUser(item, currentUser) {
  return String(item.userId) === String(currentUser.id);
}

export default isItemOwnedByUser;
