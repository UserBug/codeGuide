## React - Save only plain serializable objects in Redux

While the application is running, Redux can compare values in the store or save previous copies of the data.  
Storing data that cannot be serialized (converted to text) can make reducers work incorrectly and cause memory leaks.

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
[Redux Toolkit - Serializability Middleware](https://redux.js.org/toolkit/api/serializabilityMiddleware)

---

[Back to Code Guide - React](https://github.com/UserBug/codeGuide/tree/v3/docs/react)

[Back to Code Guide - Readme](https://github.com/UserBug/codeGuide/tree/v3)

---
Copyright © 2017 - 2027 Stas Kochenkov
