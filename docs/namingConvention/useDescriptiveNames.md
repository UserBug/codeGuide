## Naming convention - Use descriptive names

This rule applies to the names of each:

* Variable
* Constant
* Function
* Argument
* Class
* CSS class

Give as descriptive a name as possible, within reason.  
Do not worry about saving horizontal space  
as it is far more important to make your code immediately understandable by a new reader.  
Do not use abbreviations that are ambiguous or unfamiliar to readers outside your project,  
and do not abbreviate by deleting letters within a word.  
Do not use words that fit any value, such as "data", "info" or "item".  
Do not start names of classes, types and components with "New" or "Class": `Order`, not `NewOrder` or `ClassOrder`.  
In camelCase names these words are allowed: `newPassword`, `className`.  
Start a name with an underscore only if it is an unused argument: `_event`.

[Google - TS Styleguide - Descriptive names](https://google.github.io/styleguide/tsguide.html#descriptive-names)  
[Airbnb - JS Styleguide - Naming descriptive](https://github.com/airbnb/javascript#naming--descriptive)

Related:  
[Code Guide - Naming convention - Minimum length of names](https://github.com/UserBug/codeGuide/tree/v3/docs/namingConvention/minimalLengthOfNames.md)  
[Code Guide - Naming convention - Self-documenting code](https://github.com/UserBug/codeGuide/tree/v3/docs/namingConvention/selfDocumentingCode.md)

##### ❌ BAD

```typescript
let val = 42;
const str = 'Mark';
const data = { id: 1 };
const arr: string[] = [];
const cb = (e: Event) => {};
saveOnServer().catch((err) => {});
class ClassOrder {}
type NewOrder = { id: string };
```

```css
.l {}
```

##### ✔ GOOD

```typescript
let maxAllowedAnswersInForm = 42;
const USER_SHORT_NAME_IN_TITLE = 'Mark';
const userProfile = { id: 1 };
const userIds: string[] = [];
const handleSubmitButtonClick = (event: Event) => {};
saveOnServer().catch((saveOnServerError) => {});
class Order {}
type OrderDraft = { id: string };
```

```css
.defaultLinkViewForArticles {}
```

**Automation:** ESLint (partially)

```javascript
"id-denylist": [
  "error",
  "data", "info", "temp", "tmp", "val",
  "item", "obj", "arr", "str", "num",
  "cb", "ret", "res", "err", "fn",
],
"unicorn/no-keyword-prefix": ["error", {
  disallowedPrefixes: ["New", "Class", "for", "await", "let", "var", "const"],
}],
```

[eslint - id-denylist](https://eslint.org/docs/latest/rules/id-denylist)  
[eslint-plugin-unicorn - no-keyword-prefix](https://github.com/sindresorhus/eslint-plugin-unicorn/blob/main/docs/rules/no-keyword-prefix.md)

---

[Back to Code Guide - Naming convention](https://github.com/UserBug/codeGuide/tree/v3/docs/namingConvention)

[Back to Code Guide - Readme](https://github.com/UserBug/codeGuide/tree/v3)

---
Copyright © 2017 - 2027 Stas Kochenkov
