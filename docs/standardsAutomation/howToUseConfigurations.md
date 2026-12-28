## Standards automation - How to use configurations from this guide

All ESLint rules of this guide are collected in one file: [eslint.config.mjs](https://github.com/UserBug/codeGuide/tree/v3/eslint.config.mjs).  
List of automated rules: [Rules automation](https://github.com/UserBug/codeGuide/tree/v3/docs/standardsAutomation/rulesAutomation.md).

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

[Back to Code Guide - Standards automation](https://github.com/UserBug/codeGuide/tree/v3/docs/standardsAutomation)

[Back to Code Guide - Readme](https://github.com/UserBug/codeGuide/tree/v3)

---
Copyright © 2017 - 2027 Stas Kochenkov
