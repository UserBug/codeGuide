## React - Use Suspense to prevent UI blocking

If a page waits for all data before it returns the markup, the user sees an empty screen.  
Move the loading of data to a small component and wrap it in `Suspense`.  
The user immediately sees the page, and only one part of it shows that data is loading.

Do not use this approach if:

* Data affects the position of other elements on the page.
* Data is important for search engines and is placed at the top of the page.
* The request is small and fast, and the loading indicator will only blink.

The example below uses asynchronous components.  
They work only on the server (React Server Components, for example in Next.js).  
In the browser, use a library that supports `Suspense`, or [lazy](https://react.dev/reference/react/lazy) components.

[react.dev - Suspense](https://react.dev/reference/react/Suspense)

##### ❌ BAD

```tsx
const UserPage = async ({ userId }: UserPageProps) => {
  const user = await fetchUser({ userId }); // Blocks the whole page

  return (
    <div data-testid="UserPage">
      <h1>User profile</h1>
      <p>{user.name}</p>
    </div>
  );
};
```

##### ✔ GOOD

```tsx
const UserName = async ({ userId }: UserNameProps) => {
  const user = await fetchUser({ userId }); // Blocks only this component
  return <p data-testid="UserName">{user.name}</p>;
};

const UserPage = ({ userId }: UserPageProps) => (
  <div data-testid="UserPage">
    <h1>{translate('USER_PROFILE_TITLE')}</h1>
    <Suspense fallback={<Skeleton />}>
      <UserName userId={userId} />
    </Suspense>
  </div>
);
```

**Automation:** code review and instructions for code agents (`AGENTS.md`)

Related: [Code Guide - Async - Prevent waterfall chains](https://github.com/UserBug/codeGuide/tree/v3/docs/async/preventWaterfallChains.md)

---

[Back to Code Guide - React](https://github.com/UserBug/codeGuide/tree/v3/docs/react)

[Back to Code Guide - Readme](https://github.com/UserBug/codeGuide/tree/v3)

---
Copyright © 2017 - 2027 Stas Kochenkov
