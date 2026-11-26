function splitFetchedPage(fetchedItems, pageSize) {
  return {
    pageItems: fetchedItems.slice(0, pageSize),
    hasMoreItems: fetchedItems.length > pageSize,
  };
}

export default splitFetchedPage;
