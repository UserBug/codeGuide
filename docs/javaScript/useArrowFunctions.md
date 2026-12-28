## JavaScript - Use arrow functions

in all cases when you don't need context of this particular function.

[npm - eslint-plugin-prefer-arrow-functions](https://www.npmjs.com/package/eslint-plugin-prefer-arrow-functions)  
[MDN - Arrow function expressions](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Functions/Arrow_functions)  
[eslint - prefer-arrow-callback](https://eslint.org/docs/latest/rules/prefer-arrow-callback)

##### ❌ BAD

```javascript
function sum({a, b}) {
    return a + b;
}
```

##### ✔ GOOD

```javascript
const sum = ({a, b}) => (a + b); // "sum" is named arrow function which has name in stacktrace
```

---

[Back to Code Guide - JavaScript](https://github.com/UserBug/codeGuide/tree/v3/docs/javaScript)

[Back to Code Guide - Readme](https://github.com/UserBug/codeGuide/tree/v3)

---
Copyright © 2017 Stanislav Kochenkov 
