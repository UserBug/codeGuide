## React - Split Hooks if they reach the limit

Signs that the hook should be divided into several parts:

* It has more than 3 arguments (or more than 3 fields in the object with named arguments).
* It imports more than 4 files.
* It contains more than 100 lines of code. A hook is a function, so it has the same limit as other functions.

##### ❌ BAD

```typescript
// One hook loads the user, filters orders and works with the form
const useOrdersPage = ({ userId, orderStatus, defaultComment, onSubmit }: OrdersPageParams) => {
  // more than 100 lines of code
};
```

##### ✔ GOOD

```typescript
const useUser = ({ userId }: { userId: string }) => { /* ... */ };
const useOrders = ({ userId, orderStatus }: OrdersParams) => { /* ... */ };
const useCommentForm = ({ defaultComment, onSubmit }: CommentFormParams) => { /* ... */ };
```

**Automation:** ESLint (partially). The number of fields in named arguments and imports is checked during code review.

```javascript
"max-lines-per-function": ["error", { max: 100, skipBlankLines: true, skipComments: true }],
"max-params": ["error", { max: 3 }],
```

[eslint - max-params](https://eslint.org/docs/latest/rules/max-params)

Related: [Code Guide - Split Code - Slice Long Functions](https://github.com/UserBug/codeGuide/tree/v3/docs/splitCode/sliceLongFunctions.md)

---

[Back to Code Guide - React](https://github.com/UserBug/codeGuide/tree/v3/docs/react)

[Back to Code Guide - Readme](https://github.com/UserBug/codeGuide/tree/v3)

---
Copyright © 2017 - 2027 Stas Kochenkov
