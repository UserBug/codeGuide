## Files - Separate exports

If the file contains many independent entities, export them independently.  
This will allow the bundler to remove unused code (Tree Shaking) and reduce the size of the final file.

* If the file contains one entity, use `export default` and give the file the name of this entity.
* Do not combine independent entities into one object for export.
* Do not export variables that can be changed (`let`).

Related:  
[Code Guide - Files - Self-described file names](https://github.com/UserBug/codeGuide/tree/v3/docs/files/selfDescribedFileNames.md)  
[Code Guide - Files - Avoid barrel files](https://github.com/UserBug/codeGuide/tree/v3/docs/files/avoidBarrelFiles.md)

##### ❌ BAD

```typescript
const MAX_COUNT = 3;
const addProduct = () => {};
const removeProduct = () => {};

export default {
  MAX_COUNT,
  addProduct,
  removeProduct,
};
```

##### ✔ GOOD

```typescript
export const MAX_COUNT = 3;
export const addProduct = () => {};
export const removeProduct = () => {};
```

**Automation:** ESLint

```javascript
"import-x/no-mutable-exports": "error",
"import-x/no-anonymous-default-export": "error",
"import-x/no-cycle": ["error", { maxDepth: 10 }],
```

[eslint-plugin-import-x](https://github.com/un-ts/eslint-plugin-import-x)

---

[Back to Code Guide - Files](https://github.com/UserBug/codeGuide/tree/v3/docs/files)

[Back to Code Guide - Readme](https://github.com/UserBug/codeGuide/tree/v3)

---
Copyright © 2017 - 2027 Stas Kochenkov
