## Async - Handle all promises

A promise that is not awaited, not returned, and does not have a `catch` is called a **floating promise**.  
It creates several problems:

* If the promise fails, nobody handles the error.  
  It can stop the Node.js process or stay unnoticed in the browser.
* The code continues without waiting for the result,  
  which leads to an unpredictable order of operations (race conditions).

Each promise should be handled in one of these ways:

* wait for it with `await`,
* return it, so that the calling function can handle it,
* add `catch` if nobody needs to wait for the result (for example, in event handlers).

##### ❌ BAD

```typescript
const updateUserProfile = ({ userId }: { userId: string }) => {
  database.save({ id: userId }); // Nobody waits for the result or handles the error
  return { status: 'updated' };
};
```

##### ✔ GOOD

```typescript
// Wait for the result
const updateUserProfile = async ({ userId }: { userId: string }) => {
  await database.save({ id: userId });
  return { status: 'updated' };
};

// Do not wait for the result, but handle the error
const handleProfileChange = ({ userId }: { userId: string }) => {
  database.save({ id: userId }).catch((saveError) => {
    appLogger.error(new Error('Profile is not saved', { cause: saveError }));
  });
};
```

**Automation:** ESLint

```javascript
"@typescript-eslint/no-floating-promises": "error",
```

[typescript-eslint - no-floating-promises](https://typescript-eslint.io/rules/no-floating-promises/)

Related: [Code Guide - TypeScript - Event handler should not return a promise](https://github.com/UserBug/codeGuide/tree/v3/docs/typeScript/eventHandlerShouldNotReturnAPromise.md)

---

[Back to Code Guide - Async](https://github.com/UserBug/codeGuide/tree/v3/docs/async)

[Back to Code Guide - Readme](https://github.com/UserBug/codeGuide/tree/v3)

---
Copyright © 2017 - 2027 Stas Kochenkov
