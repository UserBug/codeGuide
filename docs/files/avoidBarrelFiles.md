## Files - Avoid barrel files

A **barrel file** is a file that only re-exports the content of other files,  
for example `index.ts` with `export * from './Button'`.  
Import directly from the source file instead.

Why is it important?

* One import from a barrel file loads all modules listed in it, even if you need only one.
* Popular libraries of icons and components can have up to 10,000 exports in the main file.  
  Importing such a library can take 200-800 milliseconds.  
  This slows down both development and the first start of the application on the server.
* Tree Shaking does not always help.  
  If the library is not included in the bundle, the bundler cannot optimize it.  
  If it is included, the build becomes slower, because the bundler has to analyze all modules.
* Barrel files often create circular dependencies between modules.

[Vercel - How we optimized package imports in Next.js](https://vercel.com/blog/how-we-optimized-package-imports-in-next-js)

##### ❌ BAD

```typescript
// components/index.ts
export * from './UserCard';
export { default as UserAvatar } from './UserAvatar';
```

```typescript
import { UserCard } from './components';
import { Button, TextField } from '@mui/material';
```

##### ✔ GOOD

```typescript
import UserCard from './components/UserCard';
import Button from '@mui/material/Button';
import TextField from '@mui/material/TextField';
```

**Automation:** ESLint. The rule finds barrel files in your project.  
Imports from the main file of a library are checked during code review.

```javascript
"no-barrel-files/no-barrel-files": "error",
```

[eslint-plugin-no-barrel-files](https://github.com/art0rz/eslint-plugin-no-barrel-files)

---

[Back to Code Guide - Files](https://github.com/UserBug/codeGuide/tree/v3/docs/files)

[Back to Code Guide - Readme](https://github.com/UserBug/codeGuide/tree/v3)

---
Copyright © 2017 - 2027 Stas Kochenkov
