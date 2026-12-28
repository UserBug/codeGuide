## Naming convention - Minimum length of names

Names of variables, functions and arguments must have a meaningful length.  
Single-letter names hide the intent and make code harder to read and review.

* Do not use names shorter than **2 characters**.
* Prefer full, descriptive words.
* Do not rely on the context to explain an unclear name.
* Short names are allowed only in a very small scope:
  loop indexes (`i`, `j`, `k`), coordinates (`x`, `y`) and unused arguments (`_`).

Benefits:

* Improves readability and makes code review easier.
* Makes refactoring safer, because a full name is easy to find in the project.
* Helps new team members to understand the project faster.

This rule adds an automatic check to the common rule
[Use descriptive names](https://github.com/UserBug/codeGuide/tree/v3/docs/namingConvention/useDescriptiveNames.md).

##### ❌ BAD

```typescript
const n = 'Mark';
const e = new Error('Request failed');
```

##### ✔ GOOD

```typescript
const USER_NAME = 'Mark';
const requestError = new Error('Request failed');
```

**Automation:** ESLint

```javascript
"id-length": ["error", {
  min: 2,
  exceptions: ["i", "j", "k", "x", "y", "_"],
  properties: "never",
}],
```

[eslint - id-length](https://eslint.org/docs/latest/rules/id-length)

---

[Back to Code Guide - Naming convention](https://github.com/UserBug/codeGuide/tree/v3/docs/namingConvention)

[Back to Code Guide - Readme](https://github.com/UserBug/codeGuide/tree/v3)

---
Copyright © 2017 - 2027 Stas Kochenkov
