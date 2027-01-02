## TypeScript - Remove commented-out code

Delete commented-out parts of the code.  
Blocks of code in comments make files very difficult to read and unnecessarily increase their size.  
Git keeps the history of all changes, so the deleted code can always be restored.

Related: [Code Guide - TypeScript - No errors, warnings, or logs in the console](https://github.com/UserBug/codeGuide/tree/v3/docs/typeScript/noErrorsWarningsLogsInConsole.md)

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

[Back to Code Guide - TypeScript](https://github.com/UserBug/codeGuide/tree/v3/docs/typeScript)

[Back to Code Guide - Readme](https://github.com/UserBug/codeGuide/tree/v3)

---
Copyright © 2017 - 2027 Stas Kochenkov
