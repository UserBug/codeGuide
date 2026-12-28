## Async - Avoid await in loop

`await` inside a loop starts operations one by one: each request waits for the previous one.  
In most cases, this is not necessary, and it makes the code many times slower.  
For example, 10 requests of 1 second take 10 seconds instead of 1.

Create a list of promises and wait for all of them together:

* `Promise.all` - if all results are required. It fails as soon as one of the promises fails.
* `Promise.allSettled` - if you need all results, even when some of the operations fail.

[MDN - Promise.all](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise/all)  
[MDN - Promise.allSettled](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise/allSettled)

##### ❌ BAD

```typescript
const fetchUsers = async ({ userIds }: { userIds: string[] }) => {
  const users = [];
  for (const userId of userIds) {
    const user = await fetchUser({ userId });
    users.push(user);
  }
  return users;
};
```

##### ✔ GOOD

```typescript
const fetchUsers = ({ userIds }: { userIds: string[] }) => (
  Promise.all(userIds.map((userId) => fetchUser({ userId })))
);
```

**Exception:** sequential execution is correct if each operation needs the result of the previous one,  
or if the server limits the number of parallel requests.  
For a very long list, send requests in small groups.

**Automation:** ESLint

```javascript
"no-await-in-loop": "error",
```

[eslint - no-await-in-loop](https://eslint.org/docs/latest/rules/no-await-in-loop)

---

[Back to Code Guide - Async](https://github.com/UserBug/codeGuide/tree/v3/docs/async)

[Back to Code Guide - Readme](https://github.com/UserBug/codeGuide/tree/v3)

---
Copyright © 2017 - 2027 Stas Kochenkov
