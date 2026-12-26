## JavaScript - Should I use TypeScript?

**Summary:** Yes, use TypeScript for all new code.

##### ✔ Advantages of TypeScript:

* Finds many errors at the time of writing code, before the code is started.
* Describes the contract of each function and component: which arguments it needs and what it returns.
* Makes refactoring safer, because the compiler shows all places which should be changed.
* Gives accurate suggestions to code editors and code agents.
* Allows ESLint to find more errors, for example not handled promises.
* Most popular tools support it. Node.js 22.18 and newer can run TypeScript files directly,
  if they contain only types which can be simply removed (for example, without `enum`).

##### ❌ Frequent misconceptions about TypeScript:

* Types do not check data while the application is running. There are no type checks in the compiled code.  
  Data from outside (server responses, forms, files) should be validated separately,
  for example with the help of [Zod](https://zod.dev/).
* TypeScript it is not ECMAScript. There is absolutely no guarantee that the TypeScript features will be included in the
  next ECMAScript. Therefore, prefer features which only describe types.

##### Existing JavaScript projects

There is no need to rewrite the whole project at once.  
Write new files in TypeScript and move old files step by step, when you change them.  
If TypeScript is not possible in the project, use JSDoc.

[Node.js - TypeScript](https://nodejs.org/api/typescript.html)

Related:  
[Code Guide - JavaScript - Prefer type and interface over enum](https://github.com/UserBug/codeGuide/tree/v3/docs/javaScript/preferTypeAndInterfaceOverEnum.md)  
[Code Guide - JavaScript - JSDoc for static typing](https://github.com/UserBug/codeGuide/tree/v3/docs/javaScript/jsDocForStaticTyping.md)

---

[Back to Code Guide - JavaScript](https://github.com/UserBug/codeGuide/tree/v3/docs/javaScript)

[Back to Code Guide - Readme](https://github.com/UserBug/codeGuide/tree/v3)

---
Copyright © 2017 Stanislav Kochenkov
