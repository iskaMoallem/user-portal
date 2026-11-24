import isItemOwnedByUser from './isItemOwnedByUser';

function getItemsOwnedByUser(items, currentUser) {
  return items.filter((item) => isItemOwnedByUser(item, currentUser));
}

export default getItemsOwnedByUser;
