## React - Save only plain serializable objects in Redux

During operation, Redux can compare storage values or save previous copies of the data.  
Storing reference data can lead to improper operation of reducers and memory leaks.

Do not save functions, promises, instances of classes, `Map`, `Set` or `Date`.  
For example, save a date as a string or a number.

[redux.js.org - functions, promises, or other non-serializable](https://redux.js.org/faq/organizing-state#can-i-put-functions-promises-or-other-non-serializable-items-in-my-store-state)

##### ❌ BAD

```typescript
dispatch(saveUser({ createdAt: new Date(), onUpdate: () => {} }));
```

##### ✔ GOOD

```typescript
dispatch(saveUser({ createdAt: new Date().toISOString() }));
```

**Automation:** Redux Toolkit shows a warning about such data in development mode:  
[Redux Toolkit - Serializability Middleware](https://redux-toolkit.js.org/api/serializabilityMiddleware)

---

[Back to Code Guide - React](https://github.com/UserBug/codeGuide/tree/v3/docs/react)

[Back to Code Guide - Readme](https://github.com/UserBug/codeGuide/tree/v3)

---
Copyright © 2017 Stanislav Kochenkov
