## Naming convention - JavaScript Classes and types

All definitions of JavaScript classes should use PascalCase.  
The same format is used for TypeScript types, interfaces, enums, and for React components.

[Google - JS Styleguide - Naming local variable names](https://google.github.io/styleguide/jsguide.html#naming-local-variable-names)  
[Airbnb - JS Styleguide - PascalCase](https://github.com/airbnb/javascript#naming--PascalCase)

Related: [Code Guide - JavaScript - Prefer type and interface over enum](https://github.com/UserBug/codeGuide/tree/v3/docs/javaScript/preferTypeAndInterfaceOverEnum.md)

##### ❌ BAD

```typescript
class userSession {}
class USER_SESSION {}
type user_profile = { name: string };
```

##### ✔ GOOD

```typescript
class UserSession {}
type UserProfile = { name: string };
```

**Automation:** ESLint, see the [common naming configuration](https://github.com/UserBug/codeGuide/tree/v3/docs/namingConvention/README.md#eslint-configuration)

```javascript
"new-cap": ["error", {
  newIsCap: true,
  capIsNew: false, // React functional components are called without "new"
  properties: true,
}],
```

[eslint - new-cap](https://eslint.org/docs/latest/rules/new-cap)

---

[Back to Code Guide - Naming convention](https://github.com/UserBug/codeGuide/tree/v3/docs/namingConvention)

[Back to Code Guide - Readme](https://github.com/UserBug/codeGuide/tree/v3)

---
Copyright © 2017 Stanislav Kochenkov
