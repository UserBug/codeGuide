## React - Do not use context

One of the most important reason:  
Parents did not know about context that need for children.  
This can lead to a lack of updates in children.  
Main idea of React is Components, they are "lazy" and react only on Props change.  
(PS: That's why library called "React")

If you want change something in child Component you should set new Props to it.

* All Props are as clear and visible as possible.  
  But the context remains hidden and unseen.  
  This leads to a misunderstanding of code and data source on the page,  
  which greatly increases the number of bugs and the time to resolve them.
* Props have strict typing and involved in the life cycle of the component.
* Passing data through props give possibility to use clear ways of memorization.

Context does not have these advantages.

Official React documentation say:  
"Just because you need to pass some props several levels deep doesn’t mean you should put that information into context."  
It recommends to start by passing props, or to extract components and pass JSX as `children` to them.  
[react.dev - Before you use context](https://react.dev/learn/passing-data-deeply-with-context#before-you-use-context)

> After the release of React 16.3, the context became much safer.
> Despite this, the context should be used only in
> special exceptional cases.
> In these cases, add the prefix `context` to the name of the variable:
> [Naming template for useState, useRef, useContext](https://github.com/UserBug/codeGuide/tree/v3/docs/react/namingTemplateForUseState.md)

---

[Back to Code Guide - React](https://github.com/UserBug/codeGuide/tree/v3/docs/react)

[Back to Code Guide - Readme](https://github.com/UserBug/codeGuide/tree/v3)

---
Copyright © 2017 Stanislav Kochenkov 
