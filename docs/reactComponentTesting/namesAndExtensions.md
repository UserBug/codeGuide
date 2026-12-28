## React Component testing - Names and extensions

All tests should be placed in the `__tests__` subfolder of the component.  
Test files should have the same name as the tested file, function, or component, and end with `.test.tsx` or `.test.ts`.  
Replacements of real modules and test data (mocks) should be placed in the `__tests__/__mocks__` subfolder.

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

**Automation:** ESLint (partially), see [Rules automation](https://github.com/UserBug/codeGuide/tree/v3/docs/standardsAutomation/rulesAutomation.md)

---

[Back to Code Guide - React Component testing](https://github.com/UserBug/codeGuide/tree/v3/docs/reactComponentTesting)

[Back to Code Guide - Readme](https://github.com/UserBug/codeGuide/tree/v3)

---
Copyright © 2017 - 2027 Stas Kochenkov
