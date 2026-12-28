## React - Load large components only when they are needed

Large components and libraries should not be a part of the main bundle  
if the user sees them only after an action, or if the feature is turned off.  
Load them with a dynamic `import()` when the feature becomes active.

Good candidates: editors, charts, maps, video players, animations, modal windows with complex content.

[react.dev - lazy](https://react.dev/reference/react/lazy)

##### ❌ BAD

```tsx
import VideoEditor from './VideoEditor'; // Each user downloads the editor

const VideoPage = ({ isEditorOpen }: VideoPageProps) => (
  <div data-testid="VideoPage">
    {isEditorOpen ? <VideoEditor /> : null}
  </div>
);
```

##### ✔ GOOD

```tsx
import { lazy, Suspense } from 'react';

const VideoEditor = lazy(() => import('./VideoEditor')); // Is downloaded only after opening

const VideoPage = ({ isEditorOpen }: VideoPageProps) => (
  <div data-testid="VideoPage">
    {isEditorOpen ? (
      <Suspense fallback={<Skeleton />}>
        <VideoEditor />
      </Suspense>
    ) : null}
  </div>
);
```

Loading can fail because of a bad connection.  
Use an [Error Boundary](https://react.dev/reference/react/Component#catching-rendering-errors-with-an-error-boundary)
to show a clear message in this case.

**Automation:** code review and instructions for code agents (`AGENTS.md`)

Related: [Code Guide - React - Preload pages without blocking](https://github.com/UserBug/codeGuide/tree/v3/docs/react/preloadPagesWithoutBlocking.md)

---

[Back to Code Guide - React](https://github.com/UserBug/codeGuide/tree/v3/docs/react)

[Back to Code Guide - Readme](https://github.com/UserBug/codeGuide/tree/v3)

---
Copyright © 2017 - 2027 Stas Kochenkov
