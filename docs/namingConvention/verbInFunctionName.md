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
| Events       | `handle`, `on`, `emit`                          | `handleSubmit`, `emitEvent`     |

Prefixes `is`, `has`, `should` and `can` are used for variables with a boolean value.  
A function that returns this value should start with a verb: `const isActive = checkIsActive();`

##### ❌ BAD

```typescript
const click = () => {};
const user = () => {};
const validForm = () => {};
const isFormValid = () => {};
```

##### ✔ GOOD

```typescript
const onClick = () => {};
const saveUser = () => {};
const validateForm = () => {};
const checkIsFormValid = () => {};
```

**Automation:** ESLint (partially), see [Rules automation](https://github.com/UserBug/codeGuide/tree/v3/docs/standardsAutomation/rulesAutomation.md)

---

[Back to Code Guide - Naming convention](https://github.com/UserBug/codeGuide/tree/v3/docs/namingConvention)

[Back to Code Guide - Readme](https://github.com/UserBug/codeGuide/tree/v3)

---
Copyright © 2017 - 2027 Stas Kochenkov
