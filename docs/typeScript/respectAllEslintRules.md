## TypeScript - Respect all ESLint rules

ESLint is a very important development tool. It can be distracting in the beginning, but it allows you to:

* Check that the syntax is correct.
* Perform static type checking.
* Unify the design of code throughout the project for easy understanding.
* Automatically fix minor problems, such as indentation, spaces, and quotation marks.
* Avoid many errors while writing code.

We use the list of Airbnb rules as a common base.  
All clarifications and differences should be approved by lead engineers and added to the documentation.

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

### How to use configurations from this guide

All ESLint rules of this guide are collected in one file: [eslint.config.mjs](https://github.com/UserBug/codeGuide/tree/v3/eslint.config.mjs).  
List of automated rules: [Rules automation](https://github.com/UserBug/codeGuide/tree/v3/rulesAutomation.md).

1. Copy [eslint.config.mjs](https://github.com/UserBug/codeGuide/tree/v3/eslint.config.mjs) to the root folder of your project.
2. Install packages:

```shell
npm install --save-dev eslint typescript@6 typescript-eslint eslint-import-resolver-typescript @eslint-community/eslint-plugin-eslint-comments @stylistic/eslint-plugin eslint-plugin-i18next eslint-plugin-import-x eslint-plugin-jest eslint-plugin-no-barrel-files eslint-plugin-prefer-arrow-functions eslint-plugin-react-hooks eslint-plugin-react-perf eslint-plugin-sonarjs eslint-plugin-testing-library eslint-plugin-unicorn
```

3. Run the check:

```shell
npx eslint .
```

Good to know:

* The configuration is checked with ESLint 10.17. TypeScript 7 is not supported by `typescript-eslint` yet, so use version 6.
* `eslint-plugin-prefer-arrow-functions` version 4 requires Node.js 24 or newer. For Node.js 20 and 22 use version 3.10.2.
* Rules with types need the `tsconfig.json` file, which includes all TypeScript files of the project, including tests.
* `custom/*` rules are small rules written inside the configuration file.
* Add new `no-restricted-syntax` checks to the common list `RESTRICTED_SYNTAX`.
* If your framework requires specific names of files (for example, `page.tsx`), turn off rules about file names for these files.
* CSS and SCSS files are not checked by ESLint. Use [Stylelint](https://stylelint.io/) for them.

**Attention:** if one rule is configured several times, ESLint uses only the last configuration.  
Rules `no-restricted-syntax` and `@typescript-eslint/naming-convention` are used in several documents of this guide.  
Combine all their options in one place:

```javascript
"no-restricted-syntax": [
  "error",
  { selector: "TSEnumDeclaration", message: "..." },
  { selector: "ObjectPattern > Property > ObjectPattern", message: "..." },
  // other selectors
],
```

---

[Back to Code Guide - TypeScript](https://github.com/UserBug/codeGuide/tree/v3/docs/typeScript)

[Back to Code Guide - Readme](https://github.com/UserBug/codeGuide/tree/v3)

---
Copyright © 2017 - 2027 Stas Kochenkov
