## Naming convention

* [Use descriptive names](https://github.com/UserBug/codeGuide/tree/v3/docs/namingConvention/useDescriptiveNames.md)
* [Minimum length of names](https://github.com/UserBug/codeGuide/tree/v3/docs/namingConvention/minimalLengthOfNames.md)
* [Self-documenting code](https://github.com/UserBug/codeGuide/tree/v3/docs/namingConvention/selfDocumentingCode.md)
* [Variables, functions, CSS classes](https://github.com/UserBug/codeGuide/tree/v3/docs/namingConvention/variablesFunctionsCssClasses.md)
* [TypeScript Classes and types](https://github.com/UserBug/codeGuide/tree/v3/docs/namingConvention/typeScriptClasses.md)
* [Global constants](https://github.com/UserBug/codeGuide/tree/v3/docs/namingConvention/constants.md)
* [Verb in Function name](https://github.com/UserBug/codeGuide/tree/v3/docs/namingConvention/verbInFunctionName.md)
* [URL](https://github.com/UserBug/codeGuide/tree/v3/docs/namingConvention/url.md)
* [TODO template](https://github.com/UserBug/codeGuide/tree/v3/docs/namingConvention/todoTemplate.md)

### ESLint configuration

ESLint keeps only one configuration for each rule.  
Therefore, all naming formats must be described together in one `naming-convention` rule.  
This rule needs [type information](https://typescript-eslint.io/getting-started/typed-linting/) from TypeScript.

```javascript
"@typescript-eslint/naming-convention": [
  "error",
  // Variables, functions, arguments, properties
  { selector: "default", format: ["camelCase"] },
  { selector: "import", format: ["camelCase", "PascalCase"] },
  // Permit: (_event, context) => {}
  {
    selector: "parameter",
    modifiers: ["unused"],
    format: ["camelCase"],
    leadingUnderscore: "allow",
  },
  // Global constants
  {
    selector: "variable",
    modifiers: ["const", "global"],
    format: ["camelCase", "UPPER_CASE"],
  },
  {
    selector: "variable",
    modifiers: ["const", "global"],
    types: ["string", "number", "boolean"],
    format: ["UPPER_CASE"],
  },
  {
    // Permit: const { user_name, is_active } = API_RESPONSE;
    selector: "variable",
    modifiers: ["const", "global", "destructured"],
    types: ["string", "number", "boolean"],
    format: null,
  },
  // Variables with a boolean value
  {
    selector: "variable",
    types: ["boolean"],
    format: ["PascalCase"],
    prefix: ["is", "has", "should", "can", "stateIs", "stateHas", "stateShould", "stateCan"],
  },
  { selector: "variable", modifiers: ["destructured"], types: ["boolean"], format: ["camelCase"] },
  // Functions and React components
  { selector: "variable", types: ["function"], format: ["camelCase", "PascalCase"] },
  // Classes, types, interfaces, enums
  { selector: "typeLike", format: ["PascalCase"] },
  { selector: "enumMember", format: ["PascalCase", "UPPER_CASE"] },
  // Permit: { "Content-Type": "application/json" }
  {
    selector: ["objectLiteralProperty", "typeProperty"],
    modifiers: ["requiresQuotes"],
    format: null,
  },
],
```

[typescript-eslint - naming-convention](https://typescript-eslint.io/rules/naming-convention/)

---

[Back to Code Guide - Readme](https://github.com/UserBug/codeGuide/tree/v3)

---
Copyright © 2017 - 2027 Stas Kochenkov
