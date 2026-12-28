## Split Code - Reduce Heavy nesting

Operators that increase the nesting of logic:  
`if for while switch`  
Each new level makes it harder to understand the code,  
forcing you to remember the context of all the outer blocks.
In addition, it becomes much more difficult to track the scope of `let` and `const`.

It is recommended to allow only 3 levels of nesting:

* Move the logic into separate new functions and methods.
* Use guard clauses: check wrong conditions at the beginning of the function and stop it immediately.
* Use array methods (`filter`, `map`, `forEach`) instead of loops.

[SonarSource - 5 Code Quality Tips for Reducing Cognitive Complexity](https://www.sonarsource.com/blog/5-clean-code-tips-for-reducing-cognitive-complexity/)  
[Martin Fowler - Replace Nested Conditional with Guard Clauses](https://refactoring.com/catalog/replaceNestedConditionalWithGuardClauses.html)

##### ❌ BAD

```typescript
const processOrders = ({ orders }: { orders: Order[] }) => {
  if (orders.length > 0) {
    // Nesting level 1
    for (const order of orders) {
      // Nesting level 2
      if (order.status === 'pending') {
        // Nesting level 3
        if (order.products.length > 0) {
          // Nesting level 4
          if (checkIsInStock(order)) {
            // Nesting level 5
            shipOrder(order);
          }
        }
      }
    }
  }
};
```

##### ✔ GOOD

```typescript
const processOrder = (order: Order) => {
  // Guard clause
  if (order.status !== 'pending' || order.products.length === 0) return;

  if (checkIsInStock(order)) {
    // Nesting level 1
    shipOrder(order);
  }
};

const processOrders = ({ orders }: { orders: Order[] }) => {
  orders.forEach((order) => processOrder(order));
};
```

**Automation:** ESLint

```javascript
"max-depth": ["error", { max: 3 }],
"complexity": ["error", { max: 15 }],
```

[eslint - max-depth](https://eslint.org/docs/latest/rules/max-depth)  
[eslint - complexity](https://eslint.org/docs/latest/rules/complexity)

Related: [Code Guide - TypeScript - Return early](https://github.com/UserBug/codeGuide/tree/v3/docs/typeScript/returnEarly.md)

---

[Back to Code Guide - Split Code](https://github.com/UserBug/codeGuide/tree/v3/docs/splitCode)

[Back to Code Guide - Readme](https://github.com/UserBug/codeGuide/tree/v3)

---
Copyright © 2017 - 2027 Stas Kochenkov
