function findItemByRouteId(items, routeItemId) {
  return items.find((item) => String(item.id) === routeItemId);
}

export default findItemByRouteId;
