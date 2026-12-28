## React - Create useful custom hooks

This list of hooks is recommended for creation and use,  
as it has proven to be convenient and effective:

```typescript
useComponentDidMount(callback);
```

Will execute argument function only once, when Component did mount.

```typescript
useComponentWillUnmount(callback);
```

Will execute argument function only once, when Component will unmount.

```typescript
useCallbackOnce(callback);
```

Similar to useCallback.  
Will return same function each time, no matter how often component renders.  
The function remembers props and state from the first render, so it should not read them directly.  
Use [functional setState updates](https://github.com/UserBug/codeGuide/tree/v3/docs/react/useFunctionalSetStateUpdates.md) to change the state
and [useRef](https://github.com/UserBug/codeGuide/tree/v3/docs/react/useRefForTransientValues.md) to read the latest value.

For memorization of components use standard `React.memo`:  
[Code Guide - React - Memorize large components](https://github.com/UserBug/codeGuide/tree/v3/docs/react/memorizeLargeComponents.md)

Related: [Code Guide - React - Store hooks in separated files](https://github.com/UserBug/codeGuide/tree/v3/docs/react/storeHooksInSeparatedFiles.md)

---

[Back to Code Guide - React](https://github.com/UserBug/codeGuide/tree/v3/docs/react)

[Back to Code Guide - Readme](https://github.com/UserBug/codeGuide/tree/v3)

---
Copyright © 2017 Stanislav Kochenkov
