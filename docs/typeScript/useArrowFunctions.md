## TypeScript - Use arrow functions

in all cases when you don't need context of this particular function.

[npm - eslint-plugin-prefer-arrow-functions](https://www.npmjs.com/package/eslint-plugin-prefer-arrow-functions)  
[MDN - Arrow function expressions](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Functions/Arrow_functions)  
[eslint - prefer-arrow-callback](https://eslint.org/docs/latest/rules/prefer-arrow-callback)

##### ❌ BAD

```typescript
function sum({price, tax}: {price: number; tax: number}) {
    return price + tax;
}
```

##### ✔ GOOD

```typescript
const sum = ({price, tax}: {price: number; tax: number}) => (price + tax); // "sum" is named arrow function which has name in stacktrace
```

---

[Back to Code Guide - TypeScript](https://github.com/UserBug/codeGuide/tree/v3/docs/typeScript)

[Back to Code Guide - Readme](https://github.com/UserBug/codeGuide/tree/v3)

---
Copyright © 2017 Stanislav Kochenkov 
