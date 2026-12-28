## Files - Self described file names

All files and folders should have names that describe content.

✔ For example:

* If the file contains a list of constants which is exported, use the name "constants.ts".
* If there is some helper function which is exported by default, the file should have a name like the name of this
  function ("calculateTaxAmount.ts").
* File which export by default TypeScript Class or React component should be named as this Class or component  
  with the first letter in uppercase ("UserSession.ts", "UserCard.tsx").

❌ Don't use common words like:

* "module" (use name of this module),
* "utils" (use name of the function, such files quickly collect unrelated code),
* "class" (use name of the class),
* "hoc" (use name of the higher-order component),
* "middleware" (use type of middleware or what it do)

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

**Automation:** ESLint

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
Copyright © 2017 Stanislav Kochenkov
