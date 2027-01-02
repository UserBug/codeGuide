## TypeScript - Use named arguments

If a function accepts more than one argument, use destructuring: pass one object and take its fields by name.

Benefits:

* The order of arguments is not important
* Arguments become named
* The function shows exactly which fields it needs

Do not pass a large object if the function needs only two of its fields.  
See [Interface Segregation Principle](https://github.com/UserBug/codeGuide/tree/v3/docs/principles/softwareEngineeringPrinciples.md#interface-segregation-principle).

Related:  
[Code Guide - TypeScript - Avoid nested destructuring](https://github.com/UserBug/codeGuide/tree/v3/docs/typeScript/avoidNestedDestruction.md)  
[Code Guide - React - Destructure props on one level](https://github.com/UserBug/codeGuide/tree/v3/docs/react/destructurePropsOnOneLevel.md)

##### ❌ BAD

```typescript
const calculatePrice = (itemPrice: number, count: number, discount = 1, balance = 0) => (
  (itemPrice * count * discount) - balance
);

const price = calculatePrice(5, 6, 1, 10);
```

##### ✔ GOOD

```typescript
type PriceParams = {
  itemPrice: number;
  count: number;
  discount?: number;
  balance?: number;
};

const calculatePrice = ({ itemPrice, count, discount = 1, balance = 0 }: PriceParams) => (
  (itemPrice * count * discount) - balance
);

calculatePrice({
  itemPrice: 5,
  count: 6,
  balance: 10,
});
```

**Automation:** ESLint (partially)

The rule checks only functions with a name.  
Callbacks like `reduce((sum, price) => sum + price)` are allowed, because their arguments are defined by the language.

```javascript
"no-restricted-syntax": ["error", {
  selector: ":matches(FunctionDeclaration, VariableDeclarator > :function)[params.length>1]",
  message: "Use named arguments (one destructured object) if the function has more than one argument.",
}],
```

[eslint - no-restricted-syntax](https://eslint.org/docs/latest/rules/no-restricted-syntax)

---

[Back to Code Guide - TypeScript](https://github.com/UserBug/codeGuide/tree/v3/docs/typeScript)

[Back to Code Guide - Readme](https://github.com/UserBug/codeGuide/tree/v3)

---
Copyright © 2017 - 2027 Stas Kochenkov
