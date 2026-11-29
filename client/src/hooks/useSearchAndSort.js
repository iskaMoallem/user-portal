import { useState } from 'react';
import { filterItems, sortItems } from '../utils/searchAndSort';

const NO_SORT_OPTIONS = [];

function findOptionByField(options, field) {
  return options.find((option) => option.field === field);
}

function sortIfNeeded(items, sortOption) {
  return sortOption ? sortItems(items, sortOption) : items;
}

function useSearchAndSort(items, { searchCriteria, sortOptions = NO_SORT_OPTIONS }) {
  const [searchField, setSearchField] = useState(searchCriteria[0].field);
  const [searchValue, setSearchValue] = useState('');
  const [sortField, setSortField] = useState(sortOptions[0]?.field);

  const searchCriterion = findOptionByField(searchCriteria, searchField);
  const matchingItems = filterItems(items, searchCriterion, searchValue);
  const displayedItems = sortIfNeeded(matchingItems,
    findOptionByField(sortOptions, sortField));

  function changeSearchField(newSearchField) {
    setSearchField(newSearchField);
    setSearchValue('');
  }

  return {
    displayedItems,
    searchCriterion,
    searchValue,
    changeSearchField,
    setSearchValue,
    sortField,
    setSortField,
  };
}

export default useSearchAndSort;
