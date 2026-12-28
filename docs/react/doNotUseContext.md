## React - Do not use context

One of the most important reasons:  
Parent components do not know which context their children need.  
This can lead to missing updates in the children.  
The main idea of React is components. They are "lazy" and react only to changes in props.  
(This is why the library is called "React".)

If you want to change something in a child component, you should pass new props to it.

* All props are as clear and visible as possible.  
  But the context remains hidden.  
  This makes it difficult to understand the code and the source of the data on the page,  
  which greatly increases the number of bugs and the time to resolve them.
* Props have strict typing and are involved in the life cycle of the component.
* Passing data through props makes it possible to use clear ways of memoization.

Context does not have these advantages.

The official React documentation says:  
"Just because you need to pass some props several levels deep doesn’t mean you should put that information into context."  
It recommends passing props first, or extracting components and passing JSX as `children` to them.  
[react.dev - Before you use context](https://react.dev/learn/passing-data-deeply-with-context#before-you-use-context)

> After the release of React 16.3, context became much safer.
> Despite this, context should be used only in
> exceptional cases.
> In these cases, add the prefix `context` to the name of the variable:
> [Naming template for useState, useRef, useContext](https://github.com/UserBug/codeGuide/tree/v3/docs/react/namingTemplateForUseState.md)

---

[Back to Code Guide - React](https://github.com/UserBug/codeGuide/tree/v3/docs/react)

[Back to Code Guide - Readme](https://github.com/UserBug/codeGuide/tree/v3)

---
Copyright © 2017 - 2027 Stas Kochenkov 
