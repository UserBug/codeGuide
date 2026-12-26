## Naming convention - Use descriptive names

Name of:

* Variable
* Constant
* Function
* Argument
* Class
* CssClass

Give as descriptive a name as possible, within reason.  
Do not worry about saving horizontal space  
as it is far more important to make your code immediately understandable by a new reader.  
Do not use abbreviations that are ambiguous or unfamiliar to readers outside your project,  
and do not abbreviate by deleting letters within a word.  
Do not use words that fit any value, such as "data", "info" or "item".

[Google - JS Styleguide - Naming rules common to all identifiers](https://google.github.io/styleguide/jsguide.html#naming-rules-common-to-all-identifiers)  
[Airbnb - JS Styleguide - Naming descriptive](https://github.com/airbnb/javascript#naming--descriptive)

Related:  
[Code Guide - Naming convention - Minimal length of names](https://github.com/UserBug/codeGuide/tree/v3/docs/namingConvention/minimalLengthOfNames.md)  
[Code Guide - Naming convention - Self documenting code](https://github.com/UserBug/codeGuide/tree/v3/docs/namingConvention/selfDocumentingCode.md)

##### ❌ BAD

```typescript
let val = 42;
const str = 'Mark';
const data = { id: 1 };
const arr = [];
const cb = (e) => {};
saveOnServer().catch((err) => {});
```

```css
.l {}
```

##### ✔ GOOD

```typescript
let maxAllowedAnswersInForm = 42;
const userShortNameInTitle = 'Mark';
const userProfile = { id: 1 };
const userIds = [];
const handleSubmitButtonClick = (event) => {};
saveOnServer().catch((saveOnServerError) => {});
```

```css
.defaultLinkViewForArticles {}
```

**Automation:** ESLint

```javascript
"id-denylist": [
  "error",
  "data", "info", "temp", "tmp", "val",
  "item", "obj", "arr", "str", "num",
  "cb", "ret", "res", "err", "fn",
],
"unicorn/no-keyword-prefix": ["error", {
  disallowedPrefixes: ["new", "for", "class", "await", "let", "var", "const", "_"],
}],
```

[eslint - id-denylist](https://eslint.org/docs/latest/rules/id-denylist)  
[eslint-plugin-unicorn - no-keyword-prefix](https://github.com/sindresorhus/eslint-plugin-unicorn/blob/main/docs/rules/no-keyword-prefix.md)

---

[Back to Code Guide - Naming convention](https://github.com/UserBug/codeGuide/tree/v3/docs/namingConvention)

[Back to Code Guide - Readme](https://github.com/UserBug/codeGuide/tree/v3)

---
Copyright © 2017 Stanislav Kochenkov
