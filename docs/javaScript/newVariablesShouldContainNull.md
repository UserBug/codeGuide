## JavaScript - New variables should contain null

All created, without any known values, new variables should contain null.  
This rule helps to easily distinguish non-existent properties and variables from cleaned or already created but not have
value.

Object.prototype.hasOwnProperty() cannot be conveniently applied to large objects.

It also helps maintain consistency with the server side.  
In queries "undefined" and "null" have different meanings:

- "undefined" - Value not set
- "null" - The value is set as void

[MDN Web Docs - null](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/null)  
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

[Back to Code Guide - JavaScript](https://github.com/UserBug/codeGuide/tree/v3/docs/javaScript)

[Back to Code Guide - Readme](https://github.com/UserBug/codeGuide/tree/v3)

---
Copyright © 2017 Stanislav Kochenkov
