## React Component testing - Technology stack

##### Test runner

Jest - Allows you to run tests and check their results. Created by Facebook.  
https://jestjs.io/

##### Unit tests for React Components

React Testing library - Provides a tool to render the component and interact with it in the same way as the user does.  
https://testing-library.com/docs/react-testing-library/intro

React Native Testing library - The same approach for mobile applications.  
https://oss.callstack.com/react-native-testing-library/

Enzyme is not recommended. It does not have an official version for React 17 and newer,  
and gives access to the internal state of components,
which contradicts the rule [Test as a “black box”](https://github.com/UserBug/codeGuide/tree/v3/docs/reactComponentTesting/testAsBlackBox.md).

##### End-to-End (Functional) testing of React Components

Cypress - Framework for End-to-End testing of React Applications.  
https://www.cypress.io/

Playwright - Framework for End-to-End testing in different browsers.  
https://playwright.dev/

Maestro - Framework for End-to-End testing of mobile applications.  
https://docs.maestro.dev/

---

[Back to Code Guide - React Component testing](https://github.com/UserBug/codeGuide/tree/v3/docs/reactComponentTesting)

[Back to Code Guide - Readme](https://github.com/UserBug/codeGuide/tree/v3)

---
Copyright © 2017 - 2027 Stas Kochenkov
