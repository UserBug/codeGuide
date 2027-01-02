## React - Create useful custom hooks

We recommend creating and using the following hooks,  
because they have proven to be convenient and effective:

```typescript
useComponentDidMount(callback);
```

Executes the callback function only once, when the component is mounted.

```typescript
useComponentWillUnmount(callback);
```

Executes the callback function only once, when the component is unmounted.

```typescript
useCallbackOnce(callback);
```

Similar to useCallback.  
Returns the same function each time, no matter how often the component renders.  
The function remembers props and state from the first render, so it should not read them directly.  
Use [functional setState updates](https://github.com/UserBug/codeGuide/tree/v3/docs/react/useFunctionalSetStateUpdates.md) to change the state
and [useRef](https://github.com/UserBug/codeGuide/tree/v3/docs/react/useRefForTransientValues.md) to read the latest value.

For memoization of components, use the standard `React.memo`:  
[Code Guide - React - Memoize large components](https://github.com/UserBug/codeGuide/tree/v3/docs/react/memorizeLargeComponents.md)

Related: [Code Guide - React - Store hooks in separate files](https://github.com/UserBug/codeGuide/tree/v3/docs/react/storeHooksInSeparatedFiles.md)

In new projects memoization of functions and components can be automated by [React Compiler](https://react.dev/learn/react-compiler).

---

[Back to Code Guide - React](https://github.com/UserBug/codeGuide/tree/v3/docs/react)

[Back to Code Guide - Readme](https://github.com/UserBug/codeGuide/tree/v3)

---
Copyright © 2017 - 2027 Stas Kochenkov
