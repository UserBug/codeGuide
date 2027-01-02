## Naming convention - Verb in Function name

The names of all methods and functions must contain a verb.  
Every function performs an action, so its name must clearly show this action.  
This makes functions easy to recognize in the code and helps you understand their purpose.

| Category     | Verbs                                           | Example                         |
|--------------|-------------------------------------------------|---------------------------------|
| Creation     | `create`, `build`, `generate`, `init`           | `createUser`, `generateReport`  |
| Retrieval    | `get`, `fetch`, `find`, `load`                  | `getSettings`, `fetchOrders`    |
| Modification | `set`, `update`, `modify`, `change`             | `updateProfile`, `setTheme`     |
| Removal      | `remove`, `delete`, `clear`, `destroy`, `reset` | `removeProduct`, `clearCache`   |
| Validation   | `validate`, `check`, `verify`, `test`           | `validateEmail`, `verifyToken`  |
| Processing   | `process`, `parse`, `transform`, `format`       | `parseJson`, `formatDate`       |
| Events       | `handle`, `emit`                                | `handleSubmit`, `emitEvent`     |

Prefixes `is`, `has`, `should` and `can` are used for variables with a boolean value.  
In this guide, `is` is not a verb for a function name.  
A function that returns a boolean value, including a type guard, should start with a verb: `const isActive = checkIsActive();`

Props with event handlers start with `on`. The function itself starts with `handle`: `onClick={handleClick}`.

##### ❌ BAD

```typescript
const click = () => {};
const user = () => {};
const validForm = () => {};
const isFormValid = () => {};
const isProduct = (value: unknown): value is Product => value instanceof Product;
```

##### ✔ GOOD

```typescript
const handleClick = () => {};
const saveUser = () => {};
const validateForm = () => {};
const checkIsFormValid = () => {};
const checkIsProduct = (value: unknown): value is Product => value instanceof Product;
```

**Automation:** ESLint (partially)  
[Rules automation](https://github.com/UserBug/codeGuide/tree/v3/docs/standardsAutomation/rulesAutomation.md)

---

[Back to Code Guide - Naming convention](https://github.com/UserBug/codeGuide/tree/v3/docs/namingConvention)

[Back to Code Guide - Readme](https://github.com/UserBug/codeGuide/tree/v3)

---
Copyright © 2017 - 2027 Stas Kochenkov
