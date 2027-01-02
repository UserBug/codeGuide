## React - Use functional setState updates

If the new state depends on the current state, pass a function to the state setter: `setState((prev) => ...)`.

If a handler reads the state variable directly, it creates two problems:

* The handler depends on the state and is created again after each change.  
  As a result, memoized child components render again.
* The handler can use an outdated value of the state (**stale closure**),  
  for example, after an asynchronous operation or if the dependency was forgotten.

[react.dev - Updating state based on the previous state](https://react.dev/reference/react/useState#updating-state-based-on-the-previous-state)

##### ❌ BAD

```tsx
const TodoList = () => {
  const [stateTodos, setStateTodos] = useState<Todo[]>([]);

  // Is created again each time "stateTodos" changes
  const handleAdd = useCallback((todo: Todo) => {
    setStateTodos([...stateTodos, todo]);
  }, [stateTodos]);

  // Always uses the empty list from the first render, because the dependency is missing
  const handleRemove = useCallback((todoId: string) => {
    setStateTodos(stateTodos.filter(({ id }) => id !== todoId));
  }, []);

  return <TodoEditor todos={stateTodos} onAdd={handleAdd} onRemove={handleRemove} />;
};
```

##### ✔ GOOD

```tsx
type RemoveTodoParams = { todos: Todo[]; todoId: string };

const removeTodo = ({ todos, todoId }: RemoveTodoParams) => (
  todos.filter(({ id }) => id !== todoId)
);

const TodoList = () => {
  const [stateTodos, setStateTodos] = useState<Todo[]>([]);

  // Both functions are created only once and always use the latest state
  const handleAdd = useCallback((todo: Todo) => {
    setStateTodos((prevTodos) => [...prevTodos, todo]);
  }, []);

  const handleRemove = useCallback((todoId: string) => {
    setStateTodos((prevTodos) => removeTodo({ todos: prevTodos, todoId }));
  }, []);

  return (
    <TodoEditor
      data-testid="TodoList"
      todos={stateTodos}
      onAdd={handleAdd}
      onRemove={handleRemove}
    />
  );
};
```

**Automation:** ESLint, see [Rules automation](https://github.com/UserBug/codeGuide/tree/v3/docs/standardsAutomation/rulesAutomation.md)

Related: [Code Guide - React - Reduce function re-creation](https://github.com/UserBug/codeGuide/tree/v3/docs/react/reduceFunctionsReCreation.md)

In new projects the `useCallback` wrapper can be automated by [React Compiler](https://react.dev/learn/react-compiler),
but functional updates must still be written by hand.

---

[Back to Code Guide - React](https://github.com/UserBug/codeGuide/tree/v3/docs/react)

[Back to Code Guide - Readme](https://github.com/UserBug/codeGuide/tree/v3)

---
Copyright © 2017 - 2027 Stas Kochenkov
