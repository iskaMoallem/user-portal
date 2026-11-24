import ErrorMessage from '../../components/ErrorMessage/ErrorMessage';
import LoadingMessage from '../../components/LoadingMessage/LoadingMessage';
import SearchBar from '../../components/SearchBar/SearchBar';
import SortSelect from '../../components/SortSelect/SortSelect';
import useUserResource from '../../hooks/useUserResource';
import useSearchAndSort from '../../hooks/useSearchAndSort';
import AddTodoForm from './AddTodoForm/AddTodoForm';
import TodoList from './TodoList/TodoList';
import { TODO_SEARCH_CRITERIA, TODO_SORT_OPTIONS, TODO_EDITABLE_FIELDS } from './todosConfig';
import './Todos.css';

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
      return null;
    }
    return (
      <>
        <AddTodoForm onAddTodo={addItem} />
        <div className="todos-toolbar">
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
        </div>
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
    <section className="todos-page">
      <h2>{TODOS_TITLE}</h2>
      <ErrorMessage message={errorMessage} />
      {buildTodosContent()}
    </section>
  );
}

export default Todos;
