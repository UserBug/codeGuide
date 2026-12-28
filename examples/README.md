## Examples

The same small application (a list of customer orders) written in two ways:  
one version follows the rules of the guide, the other one breaks them on purpose.  
Open both files side by side to see the difference.

| Type of code | ✔ GOOD | ❌ BAD |
|---|---|---|
| Common TypeScript code: types, functions, requests to the server, classes | [commonGood.ts](https://github.com/UserBug/codeGuide/tree/v3/examples/commonGood.ts) | [common_bad.ts](https://github.com/UserBug/codeGuide/tree/v3/examples/common_bad.ts) |
| Client code: React components and hooks | [clientGood.tsx](https://github.com/UserBug/codeGuide/tree/v3/examples/clientGood.tsx) | [client_bad.tsx](https://github.com/UserBug/codeGuide/tree/v3/examples/client_bad.tsx) |

Rules about Git, tests, and SCSS files are mostly not shown here.

### How to read the examples

* Comments in the code contain names of the rules, so you can find the full description in the guide.
* In good examples, each `File:` section is a separate file in a real project.  
  They are placed together only to keep the example short.
* In bad examples, each comment shows how the problem can be found:
  * `[ESLint]` - the problem is found by [eslint.config.mjs](https://github.com/UserBug/codeGuide/tree/v3/eslint.config.mjs).
  * `[Review]` - the problem can be found only during code review.

Do not copy code from the bad examples. Names of these files also break the rule  
[Self-described file names](https://github.com/UserBug/codeGuide/tree/v3/docs/files/selfDescribedFileNames.md) on purpose.

### How to check the examples

Run these commands in the root folder of the repository.

1. Install packages:

```shell
npm install
```

2. Check good examples. ESLint should not find any problems:

```shell
npx eslint "examples/*Good.*"
```

3. Check bad examples. ESLint should find more than 100 problems:

```shell
npx eslint "examples/*_bad.*"
```

The command `npm run lint` skips bad examples, because their problems are expected.

Related:

* [Rules automation](https://github.com/UserBug/codeGuide/tree/v3/docs/standardsAutomation/rulesAutomation.md)
* [TypeScript - Respect all ESLint rules](https://github.com/UserBug/codeGuide/tree/v3/docs/typeScript/respectAllEslintRules.md)

---

[Back to Code Guide - Readme](https://github.com/UserBug/codeGuide/tree/v3)

---
Copyright © 2017 - 2027 Stas Kochenkov
