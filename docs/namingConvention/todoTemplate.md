## Naming convention - TODO template

Each TODO comment must include additional information:  
the full name of the author and the ID of the ticket in which the problem will be fixed.

Why is it important?

* TODO comments are created for cases when a fix is needed,  
  but these changes are blocked or strongly affect the duration of the task.
* In most cases, a couple of sentences in a comment are not enough to save and share the full context of
  the issue that needs to be fixed,  
  and the author of the comment knows this context best.  
  The name immediately shows who is the best person to contact with questions.
* As a result of many actions in Git, the history of file changes can be lost or overwritten,  
  in which case it will not reflect the real author of the TODO comment.  
  Therefore, it is important to write the author's name manually.
* The ticket ID serves as a trigger for action.  
  If a comment does not have a ticket ID attached, it is unclear when and by whom it will be fixed,  
  which means it will most likely be forgotten.

__Template__: `TODO(fullName): [TICKET-ID] Description`

Related: [Code Guide - Exceptions - Handle large blocks of legacy code](https://github.com/UserBug/codeGuide/tree/v3/docs/exceptions/README.md#handle-large-blocks-of-legacy-code)

##### ❌ BAD

```typescript
// TODO fix this later
// FIXME something is wrong
```

##### ✔ GOOD

```typescript
// TODO(alanSmithee): [JIRA-1111] Split this function to simplify unit tests
```

**Automation:** ESLint with a small custom rule

```javascript
// eslintRules/todoFormat.js
const TODO_START = /^\W*(TODO|FIXME)\b/;
const TODO_TEMPLATE = /^\W*TODO\([A-Za-z]{2,}\): \[[A-Z]+-\d+\] \S/;

const createTodoFormatRule = (context) => ({
  Program: () => {
    context.sourceCode.getAllComments()
      .filter((comment) => TODO_START.test(comment.value))
      .filter((comment) => !TODO_TEMPLATE.test(comment.value))
      .forEach((comment) => {
        context.report({
          loc: comment.loc,
          message: 'Use the template: TODO(fullName): [TICKET-ID] Description',
        });
      });
  },
});

const todoFormat = { meta: { type: 'suggestion' }, create: createTodoFormatRule };

export default todoFormat;
```

```javascript
// eslint.config.js
plugins: {
  custom: { rules: { "todo-format": todoFormat } },
},
rules: {
  "custom/todo-format": "error",
},
```

---

[Back to Code Guide - Naming convention](https://github.com/UserBug/codeGuide/tree/v3/docs/namingConvention)

[Back to Code Guide - Readme](https://github.com/UserBug/codeGuide/tree/v3)

---
Copyright © 2017 - 2027 Stas Kochenkov
