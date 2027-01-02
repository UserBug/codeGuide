## TypeScript - Respect all ESLint rules

ESLint is a very important development tool. It can be distracting in the beginning, but it allows you to:

* Check that the syntax is correct.
* Perform static type checking.
* Unify the design of code throughout the project for easy understanding.
* Automatically fix minor problems, such as indentation, spaces, and quotation marks.
* Avoid many errors while writing code.

### Disable a rule only as an exception

Disabling ESLint rules in files must be an exception, not a regular practice.  
First try to fix the code. Use `eslint-disable` only when it is really impossible.

* Each ignore must target one specific rule and the smallest possible part of the code.
* Broad ignores (without the name of a rule) are not allowed.
* Each ignore must include a comment that describes why the rule cannot be applied.

Why is it important?

* Real issues are not hidden.
* All warnings of the linter stay meaningful.
* Technical debt is visible and can be reviewed.

Related: [Code Guide - Exceptions](https://github.com/UserBug/codeGuide/tree/v3/docs/exceptions)

##### ❌ BAD

```typescript
const legacyResponse: any = fetchFromLegacyApi(); // eslint-disable-line

const legacyConfig: any = loadConfig(); // eslint-disable-line @typescript-eslint/no-explicit-any
```

##### ✔ GOOD

```typescript
// eslint-disable-next-line @typescript-eslint/no-explicit-any -- The legacy library does not have types
const legacyResponse: any = fetchFromLegacyApi();
```

**Automation:** ESLint

```javascript
// Forbid eslint-disable without the name of a rule
"@eslint-community/eslint-comments/no-unlimited-disable": "error",
// Require an explanation why the rule is disabled
"@eslint-community/eslint-comments/require-description": "error",
```

[eslint-plugin-eslint-comments](https://eslint-community.github.io/eslint-plugin-eslint-comments/)

Related: [Code Guide - Standards automation - How to use configurations from this guide](https://github.com/UserBug/codeGuide/tree/v3/docs/standardsAutomation/howToUseConfigurations.md)

---

[Back to Code Guide - TypeScript](https://github.com/UserBug/codeGuide/tree/v3/docs/typeScript)

[Back to Code Guide - Readme](https://github.com/UserBug/codeGuide/tree/v3)

---
Copyright © 2017 - 2027 Stas Kochenkov
