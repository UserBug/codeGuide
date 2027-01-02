## React - Use Redux only for common data

Redux is a useful tool, but data in the store costs more than local state:

* **Each action is handled by the whole application.** It goes through all middleware and reducers,  
  then Redux notifies all subscribed components and runs their selectors.  
  The more subscribed components and the more frequent the changes, the more work.
* **Each change creates new objects** on every level of nesting, from the root of the state to the changed value.
* **Redux is not fast by default.** It needs normalized state, small subscribed components and memoized selectors.
* **The store does not free memory by itself.** Data stays there until the code removes it.  
  Local state is removed together with the component.

Therefore, connect to Redux only if:

* The client needs to store the data and to work with it: change, filter or combine it.
* The data needs to be saved after the component has been unmounted.
* The data is used by 2 or more components that do not have a single close parent in the tree.

For example: user credentials, current localization, application settings.

In all other cases, use the local state of the component.

[redux.js - Using local component state is fine](https://redux.js.org/faq/organizing-state#do-i-have-to-put-all-my-state-into-redux-should-i-ever-use-reacts-usestate-or-usereducer)  
[redux.js - Performance](https://redux.js.org/faq/performance)

**Automation:** code review and instructions for code agents (`AGENTS.md`)

---

[Back to Code Guide - React](https://github.com/UserBug/codeGuide/tree/v3/docs/react)

[Back to Code Guide - Readme](https://github.com/UserBug/codeGuide/tree/v3)

---
Copyright © 2017 - 2027 Stas Kochenkov
