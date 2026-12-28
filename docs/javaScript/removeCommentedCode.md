## JavaScript - Remove commented code

Delete commented out parts of the code.  
Blocks of code in the commentaries make it very difficult to read it and unnecessarily increase the size of the files.  
Git keeps the history of all changes, so the deleted code can always be restored.

Related: [Code Guide - JavaScript - No errors, warnings, logs in console](https://github.com/UserBug/codeGuide/tree/v3/docs/javaScript/noErrorsWarningsLogsInConsole.md)

##### ❌ BAD

```typescript
const formatNames = (names: string[]) => {
  // const allowedName = 'Mark';
  // return names.filter((name) => name === allowedName);
  return names.map((name) => name.toUpperCase());
};
```

##### ✔ GOOD

```typescript
const formatNames = (names: string[]) => (
  names.map((name) => name.toUpperCase())
);
```

**Automation:** ESLint

```javascript
"sonarjs/no-commented-code": "error",
```

[eslint-plugin-sonarjs](https://www.npmjs.com/package/eslint-plugin-sonarjs)  
[eslint-plugin-sonarjs - list of rules](https://github.com/SonarSource/SonarJS/blob/master/packages/analysis/src/jsts/rules/README.md)

---

[Back to Code Guide - JavaScript](https://github.com/UserBug/codeGuide/tree/v3/docs/javaScript)

[Back to Code Guide - Readme](https://github.com/UserBug/codeGuide/tree/v3)

---
Copyright © 2017 Stanislav Kochenkov
