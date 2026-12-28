## TypeScript - New variables should contain null

All new variables that do not have a known value yet should contain null.  
This rule helps to easily distinguish properties and variables that do not exist  
from those that were cleared or do not have a value yet.

`Object.prototype.hasOwnProperty()` is not convenient to use with large objects.

It also helps maintain consistency with the server side.  
In queries, "undefined" and "null" have different meanings:

- "undefined" - The value is not set
- "null" - The value is set as empty

[MDN Web Docs - null](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Operators/null)  
[eslint - init-declarations](https://eslint.org/docs/latest/rules/init-declarations)

Combination of:  
[eslint - no-undefined](https://eslint.org/docs/latest/rules/no-undefined)  
[eslint - no-undef-init](https://eslint.org/docs/latest/rules/no-undef-init)

##### ❌ BAD

```typescript
let selectedUser;
const userProfile = {
  phone: undefined,
};

// selectedUser        => undefined
// userProfile.phone   => undefined
// userProfile.address => undefined, the same value as for the existing "phone"
```

##### ✔ GOOD

```typescript
let selectedUser: User | null = null;
const userProfile = {
  phone: null,
};

// selectedUser        => null
// userProfile.phone   => null
// userProfile.address => undefined, because this property does not exist
```

---

[Back to Code Guide - TypeScript](https://github.com/UserBug/codeGuide/tree/v3/docs/typeScript)

[Back to Code Guide - Readme](https://github.com/UserBug/codeGuide/tree/v3)

---
Copyright © 2017 - 2027 Stas Kochenkov
