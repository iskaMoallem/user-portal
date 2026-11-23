import { useState } from 'react';
import filterItems from '../utils/filterItems';
import sortItems from '../utils/sortItems';

function findOptionByField(options, field) {
  return options.find((option) => option.field === field);
}

function useSearchAndSort(items, { searchCriteria, sortOptions }) {
  const [searchField, setSearchField] = useState(searchCriteria[0].field);
  const [searchValue, setSearchValue] = useState('');
  const [sortField, setSortField] = useState(sortOptions[0].field);

  const searchCriterion = findOptionByField(searchCriteria, searchField);
  const matchingItems = filterItems(items, searchCriterion, searchValue);
  const displayedItems = sortItems(matchingItems, findOptionByField(sortOptions, sortField));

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
