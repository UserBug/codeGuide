## React - Avoid Redux “connect”

When a component is connected to Redux with "connect()", a new wrapper is created.  
It is another component in the tree and more code to execute before rendering.  
The "mapStateToProps" functions of all connected components are called for each action in the application. This often
leads to unnecessary rendering.  
Try to use "connect()" only for components like "Page". They are controlled by the router, and only one of them is
displayed at a time.  
Then pass the data down through props.

---

[Back to Code Guide - React](https://github.com/UserBug/codeGuide/tree/v3/docs/react)

[Back to Code Guide - Readme](https://github.com/UserBug/codeGuide/tree/v3)

---
Copyright © 2017 - 2027 Stas Kochenkov 
