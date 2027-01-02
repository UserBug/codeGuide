## React - Do not use context

Context is a tool of React for special cases: a value that changes rarely and is needed by many distant components.  
Libraries use it inside, for example routers, Redux and translation libraries.  
Most applications do not need their own context.

The React documentation warns:  
"Context is very tempting to use! However, this also means it's too easy to overuse it."

### Disadvantages

* **The data flow is hidden.** Props show which data a component uses and where it comes from. Context hides it.
* **The component depends on its place in the tree.** It works only inside the right provider.  
  Without the provider, it silently receives the default value.  
  Such a component is harder to reuse, move and test.
* **Each change renders all consumers.** React renders again every component that reads the context,  
  and `memo` does not stop it. A component cannot subscribe to one field of the value.
* **Context is not supported in Server Components.**

### Use first

1. **Props.** They make the data flow explicit.
2. **Composition.** Pass JSX as `children`, so the data skips the components that do not use it.
3. **Redux**, if distant components need the same data:  
   [Code Guide - React - Use Redux only for common data](https://github.com/UserBug/codeGuide/tree/v3/docs/react/useReduxOnlyForCommonData.md)

If none of them fits, context is allowed as an [exception](https://github.com/UserBug/codeGuide/tree/v3/docs/exceptions).  
In this case, add the prefix `context` to the name of the variable:  
[Code Guide - React - Naming template for useState, useRef, useContext](https://github.com/UserBug/codeGuide/tree/v3/docs/react/namingTemplateForUseState.md)

[react.dev - Before you use context](https://react.dev/learn/passing-data-deeply-with-context#before-you-use-context)  
[react.dev - useContext, caveats](https://react.dev/reference/react/useContext#caveats)

**Automation:** ESLint (partially). The rule reports each call of `createContext`,
see [Rules automation](https://github.com/UserBug/codeGuide/tree/v3/docs/standardsAutomation/rulesAutomation.md)

---

[Back to Code Guide - React](https://github.com/UserBug/codeGuide/tree/v3/docs/react)

[Back to Code Guide - Readme](https://github.com/UserBug/codeGuide/tree/v3)

---
Copyright © 2017 - 2027 Stas Kochenkov 
