## React - Preload pages without blocking

Each page should be a separate asynchronous module, so the user downloads only the code of the current page.  
Other important pages can be downloaded in advance, but only after the current page is ready.  
As a result, the first page opens faster, and the next pages open without a delay.

1. Connect pages with the help of dynamic `import()` (`lazy` or `next/dynamic`).
2. Start preloading in `useEffect`. It works only in the browser and only after the first render.
3. Use `requestIdleCallback` to wait until the browser is free.  
   Not all browsers support it, so add a simple replacement.

[react.dev - lazy](https://react.dev/reference/react/lazy)  
[MDN - requestIdleCallback](https://developer.mozilla.org/en-US/docs/Web/API/Window/requestIdleCallback)

##### ❌ BAD

```tsx
import HomePage from './pages/HomePage';
import DashboardPage from './pages/DashboardPage'; // Large page is included in the main bundle

const App = () => (
  <Routes>
    <Route path="/" element={<HomePage />} />
    <Route path="/dashboard" element={<DashboardPage />} />
  </Routes>
);
```

##### ✔ GOOD

```tsx
// preloadWhenIdle.ts
const PRELOAD_DELAY = 2000;

const preloadWhenIdle = (loadModule: () => Promise<unknown>) => {
  const startPreload = () => {
    loadModule().catch(appLogger.error);
  };

  if ('requestIdleCallback' in window) {
    window.requestIdleCallback(startPreload);
  } else {
    setTimeout(startPreload, PRELOAD_DELAY);
  }
};

export default preloadWhenIdle;
```

```tsx
// App.tsx
import { lazy, Suspense, useEffect } from 'react';
import HomePage from './pages/HomePage';
import preloadWhenIdle from './preloadWhenIdle';

const loadDashboardPage = () => import('./pages/DashboardPage');
const DashboardPage = lazy(loadDashboardPage);

const App = () => {
  useEffect(() => {
    preloadWhenIdle(loadDashboardPage);
  }, []);

  return (
    <Suspense fallback={<PageLoader />}>
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/dashboard" element={<DashboardPage />} />
      </Routes>
    </Suspense>
  );
};

export default App;
```

**Automation:** code review and instructions for code agents (`AGENTS.md`)

Related: [Code Guide - React - Load large components only when they are needed](https://github.com/UserBug/codeGuide/tree/v3/docs/react/loadLargeComponentsWhenNeeded.md)

---

[Back to Code Guide - React](https://github.com/UserBug/codeGuide/tree/v3/docs/react)

[Back to Code Guide - Readme](https://github.com/UserBug/codeGuide/tree/v3)

---
Copyright © 2017 - 2027 Stas Kochenkov
