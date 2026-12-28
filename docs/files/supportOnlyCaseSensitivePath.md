## Files - Support only case-sensitive paths

According to the naming convention, letter case (uppercase or lowercase) is an extremely important part of a name.  
For example, "User" is a class, and "user" is an instance of the class "User".

```typescript
// Two absolutely correct imports that can exist in one file.
import Documents from './components/Documents';
import documents from './components/documents';
```

If letter case is ignored, it is not clear which file is imported,  
and the project may not start correctly on Unix systems.

**Automation:** ESLint

```javascript
"import-x/no-unresolved": ["error", { caseSensitive: true, caseSensitiveStrict: true }],
```

[eslint-plugin-import-x - no-unresolved](https://github.com/un-ts/eslint-plugin-import-x/blob/master/docs/rules/no-unresolved.md)

---

[Back to Code Guide - Files](https://github.com/UserBug/codeGuide/tree/v3/docs/files)

[Back to Code Guide - Readme](https://github.com/UserBug/codeGuide/tree/v3)

---
Copyright © 2017 - 2027 Stas Kochenkov
