import useItemsCollection from './useItemsCollection';
import useCurrentUser from './useCurrentUser';

const USER_ID_FIELD = 'userId';

function useUserResource(resourceName, editableFields) {
  const { currentUser } = useCurrentUser();
  const itemsCollection = useItemsCollection(resourceName, {
    filterField: USER_ID_FIELD,
    filterValue: currentUser.id,
    editableFields,
  });

  function addUserItem(newItemFields) {
    return itemsCollection.addItem({ ...newItemFields, userId: currentUser.id });
  }

  return { ...itemsCollection, addItem: addUserItem };
}

export default useUserResource;
