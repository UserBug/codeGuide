## React - Avoid Redux “connect”

Use the hooks `useSelector` and `useDispatch` to read data from the Redux store and to dispatch actions.  
They can be called in components and in custom hooks.

`connect()` is the old API of React Redux, and the Redux team has moved away from it.  
Since React Redux 9.3.0 it is marked as deprecated: it still works, but hooks are recommended instead.  
Do not use `connect()` in new code.

* `connect()` creates a wrapper. It is another component in the tree and more code to execute before rendering.
* The source of the data is hidden: props of the component are built by `mapStateToProps` outside of it.
* `connect()` is difficult to type with TypeScript. Hooks need much less code.

Unlike `connect()`, hooks do not stop the render of a component when its parent renders.  
If it is needed, use `React.memo`:
[Code Guide - React - Memoize large components](https://github.com/UserBug/codeGuide/tree/v3/docs/react/memorizeLargeComponents.md)

In TypeScript, create typed versions of these hooks once and use them in the whole application:  
[Redux - Define Typed Hooks](https://redux.js.org/usage/usage-with-typescript#define-typed-hooks)

[Redux - Use the React-Redux Hooks API](https://redux.js.org/style-guide/#use-the-react-redux-hooks-api)  
[React Redux - Hooks](https://redux.js.org/react-redux/api/hooks)  
[React Redux - connect](https://redux.js.org/react-redux/api/connect)  
[Redux - Migrating connect to Hooks](https://redux.js.org/usage/migrating-to-modern-redux#migrating-connect-to-hooks)

### Each component reads a small piece of data

Do not read a large object in one parent component to pass its parts down through props.  
Then each change of this object renders the parent and, by default, all its children.

* Each component reads only the values it needs.  
  For example, a list reads only the IDs of users, and each row reads its own user by ID.
* Read each value with a separate `useSelector` call.  
  `useSelector` compares results by reference,  
  so a selector that returns a new object or array renders the component after every action.
* If a component needs all fields of one object from the store, read this object with one call.

[Redux - Connect More Components to Read Data from the Store](https://redux.js.org/style-guide/#connect-more-components-to-read-data-from-the-store)  
[Redux - Call useSelector Multiple Times in Function Components](https://redux.js.org/style-guide/#call-useselector-multiple-times-in-function-components)

Related:  
[Code Guide - React - Use Redux only for common data](https://github.com/UserBug/codeGuide/tree/v3/docs/react/useReduxOnlyForCommonData.md)  
[Code Guide - React - Store hooks in separate files](https://github.com/UserBug/codeGuide/tree/v3/docs/react/storeHooksInSeparatedFiles.md)

##### ❌ BAD

```tsx
// "connect" is deprecated. The page reads all users and passes them down through props.
// A change of one user renders the page and all rows.
const UsersPage = ({ users }: UsersPageProps) => (
  <ul data-testid="UsersPage">
    {Object.values(users).map((user) => <UserRow key={user.id} user={user} />)}
  </ul>
);

const mapStateToProps = (state: RootState) => ({ users: state.users.entities });

export default connect(mapStateToProps)(UsersPage);
```

##### ✔ GOOD

```tsx
// UserList.tsx - renders again only when a user is added or removed
const UserList = () => {
  const userIds = useSelector((state: RootState) => state.users.ids);

  return (
    <ul data-testid="UserList">
      {userIds.map((userId) => <UserRow key={userId} userId={userId} />)}
    </ul>
  );
};

export default UserList;
```

```tsx
// UserRow.tsx - a change of the name of one user renders only the row of this user
const UserRow = ({ userId }: UserRowProps) => {
  const userName = useSelector((state: RootState) => state.users.entities[userId]?.name);
  const handleRemoveClick = useRemoveUser({ userId });

  return (
    <li data-testid="UserRow">
      {userName}
      <button onClick={handleRemoveClick}>{translate('REMOVE')}</button>
    </li>
  );
};

export default UserRow;
```

```typescript
// useRemoveUser.ts - the hooks of Redux can also be called in custom hooks
const useRemoveUser = ({ userId }: { userId: string }) => {
  const dispatch = useDispatch<AppDispatch>();

  return useCallback(() => {
    dispatch(removeUser({ userId }));
  }, [dispatch, userId]);
};

export default useRemoveUser;
```

**Automation:** ESLint (partially). The rule finds imports of `connect`.  
How much data a component reads is checked during code review.

```javascript
"no-restricted-imports": ["error", {
  paths: [{
    name: "react-redux",
    importNames: ["connect", "legacy_connect"],
    message: "Use the hooks useSelector and useDispatch instead of connect().",
  }],
}],
```

---

[Back to Code Guide - React](https://github.com/UserBug/codeGuide/tree/v3/docs/react)

[Back to Code Guide - Readme](https://github.com/UserBug/codeGuide/tree/v3)

---
Copyright © 2017 - 2027 Stas Kochenkov 
