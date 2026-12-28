## Async - Prevent waterfall chains

**Waterfall** is a chain of operations where each one waits for the previous one without a real need.

* Start independent operations immediately, even if you need their results later.
* Wait for independent operations together with the help of `Promise.all`.
* Use sequential `await` only if the next operation needs the result of the previous one.

##### ❌ BAD

```typescript
const loadHomePage = async ({ sessionId }: { sessionId: string }) => {
  const session = await fetchSession({ sessionId });
  const settings = await fetchSettings(); // Waits for the session without a need
  const banner = await fetchBanner(); // Waits for the settings without a need
  const user = await fetchUser({ userId: session.userId });

  return { user, settings, banner };
};
```

##### ✔ GOOD

```typescript
const fetchSessionUser = async ({ sessionId }: { sessionId: string }) => {
  const session = await fetchSession({ sessionId });
  return fetchUser({ userId: session.userId }); // Really needs the session
};

const loadHomePage = async ({ sessionId }: { sessionId: string }) => {
  const [user, settings, banner] = await Promise.all([
    fetchSessionUser({ sessionId }),
    fetchSettings(),
    fetchBanner(),
  ]);

  return { user, settings, banner };
};
```

**Attention:** if you start a promise and wait for it later, an error can appear before anyone handles it.  
Pass all started promises to one `Promise.all` to avoid it.

**Automation:** code review and instructions for code agents (`AGENTS.md`)

Related: [Code Guide - Async - Avoid await in loop](https://github.com/UserBug/codeGuide/tree/v3/docs/async/avoidAwaitInLoop.md)

---

[Back to Code Guide - Async](https://github.com/UserBug/codeGuide/tree/v3/docs/async)

[Back to Code Guide - Readme](https://github.com/UserBug/codeGuide/tree/v3)

---
Copyright © 2017 - 2027 Stas Kochenkov
