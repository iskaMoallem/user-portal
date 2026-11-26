const FIRST_ITEM_ID = 1;

function getNextPageStartId(items) {
  if (items.length === 0) {
    return FIRST_ITEM_ID;
  }
  return items[items.length - 1].id + 1;
}

export default getNextPageStartId;
