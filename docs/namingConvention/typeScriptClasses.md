## Naming convention - TypeScript Classes and types

All definitions of TypeScript classes should use PascalCase.  
The same format is used for types, interfaces, enums, and for React components.

[Google - TS Styleguide - Rules by identifier type](https://google.github.io/styleguide/tsguide.html#rules-by-identifier-type)  
[Airbnb - JS Styleguide - PascalCase](https://github.com/airbnb/javascript#naming--PascalCase)

Related: [Code Guide - TypeScript - Prefer type and interface over enum](https://github.com/UserBug/codeGuide/tree/v3/docs/typeScript/preferTypeAndInterfaceOverEnum.md)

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
  // eslint-disable-next-line unicorn/no-keyword-prefix -- "newIsCap" is the name of the option in ESLint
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
Copyright © 2017 - 2027 Stas Kochenkov
