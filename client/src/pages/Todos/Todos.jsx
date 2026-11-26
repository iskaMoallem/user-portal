import ErrorMessage from '../../components/ErrorMessage/ErrorMessage';
import LoadingMessage from '../../components/LoadingMessage/LoadingMessage';
import PageSection from '../../components/PageSection/PageSection';
import RetryButton from '../../components/RetryButton/RetryButton';
import SearchBar from '../../components/SearchBar/SearchBar';
import SortSelect from '../../components/SortSelect/SortSelect';
import Toolbar from '../../components/Toolbar/Toolbar';
import useUserResource from '../../hooks/useUserResource';
import useSearchAndSort from '../../hooks/useSearchAndSort';
import AddTodoForm from './AddTodoForm/AddTodoForm';
import TodoList from './TodoList/TodoList';
import { TODO_SEARCH_CRITERIA, TODO_SORT_OPTIONS, TODO_EDITABLE_FIELDS } from './todosConfig';

const TODOS_RESOURCE = 'todos';
const TODOS_TITLE = 'משימות';
const NO_TODOS_MESSAGE = 'אין משימות להצגה';
const NO_MATCHING_TODOS_MESSAGE = 'לא נמצאו משימות מתאימות';
const TODOS_LIST_SETTINGS = {
  searchCriteria: TODO_SEARCH_CRITERIA,
  sortOptions: TODO_SORT_OPTIONS,
};

function Todos() {
  const {
    items: todos,
    isLoading,
    hasLoadingFailed,
    errorMessage,
    reloadItems,
    isItemLocked,
    addItem,
    updateItem,
    removeItem,
  } = useUserResource(TODOS_RESOURCE, TODO_EDITABLE_FIELDS);
  const {
    displayedItems: displayedTodos,
    searchCriterion,
    searchValue,
    changeSearchField,
    setSearchValue,
    sortField,
    setSortField,
  } = useSearchAndSort(todos, TODOS_LIST_SETTINGS);

  const emptyListMessage = todos.length === 0 ? NO_TODOS_MESSAGE : NO_MATCHING_TODOS_MESSAGE;

  function buildTodosContent() {
    if (isLoading) {
      return <LoadingMessage />;
    }
    if (hasLoadingFailed) {
      return <RetryButton onRetry={reloadItems} />;
    }
    return (
      <>
        <AddTodoForm onAddTodo={addItem} />
        <Toolbar>
          <SearchBar
            searchCriterion={searchCriterion}
            searchCriteria={TODO_SEARCH_CRITERIA}
            searchValue={searchValue}
            onFieldChange={changeSearchField}
            onValueChange={setSearchValue}
          />
          <SortSelect
            sortOptions={TODO_SORT_OPTIONS}
            selectedField={sortField}
            onSortFieldChange={setSortField}
          />
        </Toolbar>
        <TodoList
          todos={displayedTodos}
          emptyListMessage={emptyListMessage}
          isTodoLocked={isItemLocked}
          onUpdateTodo={updateItem}
          onDeleteTodo={removeItem}
        />
      </>
    );
  }

  return (
    <PageSection title={TODOS_TITLE}>
      <ErrorMessage message={errorMessage} />
      {buildTodosContent()}
    </PageSection>
  );
}

export default Todos;
