## React - Use Redux only for common data

Redux is a useful tool, but it has disadvantages.  
Each dispatched action causes a complete copy of the entire store.  
In an application with only one reducer, this slows down the rendering of components only slightly.  
The slowdown increases with each new middleware.  
In addition, careless work with the store can lead to the accumulation of unnecessary data and memory leaks.

Therefore, connect to Redux only if:

* The data needs to be cached.
* The data needs to be saved after the component has been unmounted.
* The data is used by 2 or more components that do not have a single close parent in the tree.

For example: user credentials, current localization, application settings.

In all other cases, use the local state of the component.

[redux.js - Using local component state is fine](https://redux.js.org/faq/organizing-state#do-i-have-to-put-all-my-state-into-redux-should-i-ever-use-reacts-usestate-or-usereducer)

**Automation:** code review and instructions for code agents (`AGENTS.md`)

---

[Back to Code Guide - React](https://github.com/UserBug/codeGuide/tree/v3/docs/react)

[Back to Code Guide - Readme](https://github.com/UserBug/codeGuide/tree/v3)

---
Copyright © 2017 - 2027 Stas Kochenkov
