## React Component testing - Names and extensions

All tests should be placed in sub-folder `__tests__` of Component.  
Tests files should have same name as file/function/component and have `.test.tsx`, `.test.ts` or `.test.js` in the end.  
Replacements of real modules and test data (mocks) should be placed in sub-folder `__tests__/__mocks__`.

[Configuring Jest](https://jestjs.io/docs/configuration)

Related: [Code Guide - Files - Screaming Architecture](https://github.com/UserBug/codeGuide/tree/v3/docs/files/screamingArchitecture.md)

```
userCard
    __tests__
        __mocks__
            userProfile.json
        UserCard.test.tsx
        formatUserName.test.ts
    UserCard.tsx
    formatUserName.ts
```

**Automation:** ESLint (partially), see [Rules automation](https://github.com/UserBug/codeGuide/tree/v3/rulesAutomation.md)

---

[Back to Code Guide - React Component testing](https://github.com/UserBug/codeGuide/tree/v3/docs/reactComponentTesting)

[Back to Code Guide - Readme](https://github.com/UserBug/codeGuide/tree/v3)

---
Copyright © 2017 Stanislav Kochenkov
