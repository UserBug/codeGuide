## Naming convention - Global constants

Global constants should use snake case with all letters in uppercase.

Not every variable declared with `const` is a constant in this sense.  
Uppercase is reserved only for values that never change and have a constant meaning in the project:

* **Primitive values** (string, number, boolean) declared at the top level of a file: always uppercase.
* **Static lists and settings** (arrays, objects) that are never modified: uppercase is allowed.
* **Function results** and local variables: camelCase.

[Google - TS Styleguide - Constants](https://google.github.io/styleguide/tsguide.html#constants)  
[Airbnb - JS Styleguide - Naming uppercase](https://github.com/airbnb/javascript#naming--uppercase)

##### ❌ BAD

```typescript
const maxRetries = 5;
const ApiUrl = 'https://api.example.com';
const is_debug_mode = true;
const USER_SETTINGS = loadUserSettings();
const CALCULATE_PRICE = () => {};
```

##### ✔ GOOD

```typescript
const MAX_RETRIES = 5;
const API_URL = 'https://api.example.com';
const IS_DEBUG_MODE = true;
// Object.freeze protects the array from changes
const DEFAULT_ROLES = Object.freeze(['Admin', 'User', 'Guest']);
const userSettings = loadUserSettings();
const calculatePrice = () => {};
```

**Automation:** ESLint, see the [common naming configuration](https://github.com/UserBug/codeGuide/tree/v3/docs/namingConvention/README.md#eslint-configuration).

ESLint checks the type of a value, but not where the value comes from.  
A function result at the top level of a file is also reported if it is a string, a number, or a boolean.  
In this case, move the call inside a function.

---

[Back to Code Guide - Naming convention](https://github.com/UserBug/codeGuide/tree/v3/docs/namingConvention)

[Back to Code Guide - Readme](https://github.com/UserBug/codeGuide/tree/v3)

---
Copyright © 2017 - 2027 Stas Kochenkov
