## Exceptions

Rules of this guide keep the code clean, readable and fast.  
But in real projects it is not always possible to follow them immediately.  
This document describes what to do in such situations, so that each exception is visible and has a plan.

* [Bypass an ESLint rule for a valid reason](#bypass-an-eslint-rule-for-a-valid-reason)
* [Handle large blocks of legacy code](#handle-large-blocks-of-legacy-code)

---

### Bypass an ESLint rule for a valid reason

`eslint-disable` is allowed only in rare cases, when a rule cannot be met because of external limits.  
Follow the requirements from
[Respect all ESLint rules](https://github.com/UserBug/codeGuide/tree/v3/docs/typeScript/respectAllEslintRules.md#disable-a-rule-only-as-an-exception):  
one specific rule, the smallest part of the code, and an explanation.

For example, an external API requires names in snake_case, but our rule requires camelCase.

##### ❌ BAD

```typescript
// eslint-disable-next-line
const paymentRequest = { user_id: 12345 };
```

##### ✔ GOOD

```typescript
// eslint-disable-next-line @typescript-eslint/naming-convention -- The payment API requires snake_case
const paymentRequest = { user_id: 12345 };
```

If such an API is used in many places, do not repeat the ignore.  
Create one [adapter](https://github.com/UserBug/codeGuide/tree/v3/docs/splitCode/useOneThirdPartyApiPerFile.md) for it and keep the ignore only there.

---

### Handle large blocks of legacy code

Sometimes you need to change only a couple of lines in an old file  
that already breaks the rules (for example, a file of more than 400 lines or a function of more than 100 lines).  
Full refactoring of this file is usually outside the scope of the current task.

In this case, document the technical debt and create a plan to fix it:

1. **Create a ticket** for refactoring in the issue tracking system.  
   It is convenient to collect all such tickets in one Epic.
2. **Add the path** of each affected file to the description of the ticket.
3. **Add labels** to the ticket, for example `refactor` and `techdebt`.
4. **Add a TODO and an ignore** to the code: the [TODO](https://github.com/UserBug/codeGuide/tree/v3/docs/namingConvention/todoTemplate.md)
   contains your full name and the ID of the new ticket, and the ignore contains the reason.

This exception is only for existing code. New files and functions should follow the rules from the beginning.

##### ✔ GOOD

```tsx
// TODO(alanSmithee): [JIRA-1111] Split App into smaller components and remove this ignore
// eslint-disable-next-line max-lines-per-function -- Legacy component, the start of the application depends on the order of effects
const App = () => {
  // ... existing legacy code ...
};
```

---

Related: [Code Guide - The spirit of the law is above the letter](https://github.com/UserBug/codeGuide/tree/v3#the-spirit-of-the-law-is-above-the-letter)

---

[Back to Code Guide - Readme](https://github.com/UserBug/codeGuide/tree/v3)

---
Copyright © 2017 - 2027 Stas Kochenkov
