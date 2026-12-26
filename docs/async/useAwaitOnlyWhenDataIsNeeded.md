## Async - Use await only when data is needed

Move `await` to the place where its result is really used.  
Otherwise the function waits for data even in cases when this data is not needed.

##### ❌ BAD

```typescript
const getUserReport = async ({ userId, isReportEnabled }: UserReportParams) => {
  const user = await fetchUser({ userId }); // Is called even if the report is disabled
  let userReport = null;

  if (isReportEnabled) {
    userReport = createUserReport({ user });
  }

  return userReport;
};
```

##### ✔ GOOD

```typescript
const getUserReport = async ({ userId, isReportEnabled }: UserReportParams) => {
  let userReport = null;

  if (isReportEnabled) {
    const user = await fetchUser({ userId });
    userReport = createUserReport({ user });
  }

  return userReport;
};
```

**Automation:** code review and instructions for code agents (`AGENTS.md`)

Related: [Code Guide - Async - Prevent waterfall chains](https://github.com/UserBug/codeGuide/tree/v3/docs/async/preventWaterfallChains.md)

---

[Back to Code Guide - Async](https://github.com/UserBug/codeGuide/tree/v3/docs/async)

[Back to Code Guide - Readme](https://github.com/UserBug/codeGuide/tree/v3)

---
Copyright © 2017 Stanislav Kochenkov
