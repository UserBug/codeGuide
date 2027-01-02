## TypeScript - New variables should contain null

All new variables and properties that do not have a known value yet should contain `null`.  
This rule helps to easily distinguish properties that do not exist  
from those that were cleared or do not have a value yet:

* `null` - it exists, but has no value: the value is not known yet or was cleared.
* `undefined` - it does not exist.

Therefore, never assign `undefined` directly:

* To create or clear a variable or a property, use `null`.
* To remove a property, use `delete`.
* To check that a property does not exist, use `typeof userProfile.phone === 'undefined'`  
  or `Object.hasOwn(userProfile, 'phone')`.

It also helps maintain consistency with the server side.  
In queries, a property with `null` is sent as empty, and a property that does not exist is not sent.

[MDN Web Docs - null](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Operators/null)  
[MDN Web Docs - Object.hasOwn](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Object/hasOwn)  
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
type UserProfile = { phone?: string | null; address?: string | null };

let selectedUser: User | null = null;
const userProfile: UserProfile = {
  phone: null,
};

// selectedUser        => null
// userProfile.phone   => null
// userProfile.address => undefined, because this property does not exist

delete userProfile.phone; // Remove the property instead of "userProfile.phone = undefined"

const isPhoneMissing = typeof userProfile.phone === 'undefined'; // true
const hasPhone = Object.hasOwn(userProfile, 'phone'); // false
```

---

[Back to Code Guide - TypeScript](https://github.com/UserBug/codeGuide/tree/v3/docs/typeScript)

[Back to Code Guide - Readme](https://github.com/UserBug/codeGuide/tree/v3)

---
Copyright © 2017 - 2027 Stas Kochenkov
