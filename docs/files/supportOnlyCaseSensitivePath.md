## Files - Support only case-sensitive path

According to the naming convention, register is an extremely important part of the name.  
For example, "User" is a class, and "user" is an instance of the class "User."

```typescript
// Two absolutely correct imports that can exist in one file.
import Documents from './components/Documents';
import documents from './components/documents';
```

The lack of sensitivity to the register leads to uncertainty of imports  
and the inability to correctly support the launch of projects on Unix.

**Automation:** ESLint

```javascript
"import-x/no-unresolved": ["error", { caseSensitive: true, caseSensitiveStrict: true }],
```

[eslint-plugin-import-x - no-unresolved](https://github.com/un-ts/eslint-plugin-import-x/blob/master/docs/rules/no-unresolved.md)

---

[Back to Code Guide - Files](https://github.com/UserBug/codeGuide/tree/v3/docs/files)

[Back to Code Guide - Readme](https://github.com/UserBug/codeGuide/tree/v3)

---
Copyright © 2017 Stanislav Kochenkov
