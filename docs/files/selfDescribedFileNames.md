## Files - Self-described file names

All files and folders should have names that describe their content.

✔ For example:

* If the file contains a list of exported constants, use the name "constants.ts".
* If the file exports a helper function by default, give the file the same name as this
  function ("calculateTaxAmount.ts").
* A file that exports a TypeScript class or a React component by default should have the name of this class or component,  
  with the first letter in uppercase ("UserSession.ts", "UserCard.tsx").

❌ Don't use common words like:

* "module" (use the name of this module),
* "utils" (use the name of the function, because such files quickly collect unrelated code),
* "class" (use the name of the class),
* "hoc" (use the name of the higher-order component),
* "middleware" (use the type of middleware or what it does).

##### ❌ BAD

```
module.ts
utils.ts
class.ts
hoc.tsx
middleware.ts
```

##### ✔ GOOD

```
constants.ts
formatCurrency.ts
UserSession.ts
withAuthorization.tsx
loggingMiddleware.ts
```

**Automation:** ESLint (partially)

```javascript
"unicorn/filename-case": ["error", {
  cases: { camelCase: true, pascalCase: true },
}],
"unicorn/no-empty-file": "error",
```

[eslint-plugin-unicorn - filename-case](https://github.com/sindresorhus/eslint-plugin-unicorn/blob/main/docs/rules/filename-case.md)  
[eslint-plugin-unicorn - no-empty-file](https://github.com/sindresorhus/eslint-plugin-unicorn/blob/main/docs/rules/no-empty-file.md)

---

[Back to Code Guide - Files](https://github.com/UserBug/codeGuide/tree/v3/docs/files)

[Back to Code Guide - Readme](https://github.com/UserBug/codeGuide/tree/v3)

---
Copyright © 2017 - 2027 Stas Kochenkov
