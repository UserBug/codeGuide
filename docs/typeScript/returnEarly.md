## TypeScript - Return early

Check conditions at the beginning of the function.  
If no calculations are needed, return the result immediately.

* The reader sees all special cases first, and then only the main logic.
* The main logic does not need an additional level of nesting.
* The function does not do useless work.

##### ❌ BAD

```typescript
const calculateDiscount = (order: Order | null) => {
    let discount = 0;
    if (order && order.products.length > 0) {
        const productsPrice = calculateProductsPrice(order.products);
        if (productsPrice > 100) {
            discount = productsPrice * 0.1;
        }
    }
    return discount;
};
```

##### ✔ GOOD

```typescript
const calculateDiscount = (order: Order | null) => {
    if (!order || order.products.length === 0) return 0; // No calculations are needed

    const productsPrice = calculateProductsPrice(order.products);
    return productsPrice > 100 ? productsPrice * 0.1 : 0;
};
```

[Szymon Krajewski - Why should you return early?](https://szymonkrajewski.pl/why-should-you-return-early/)  
[Anthony Steele - The Single Return Law](https://www.anthonysteele.co.uk/TheSingleReturnLaw.html)  
[Wikipedia - Early exit](https://en.wikipedia.org/wiki/Structured_programming#Early_exit)

Related: [Code Guide - Split Code - Reduce Heavy nesting](https://github.com/UserBug/codeGuide/tree/v3/docs/splitCode/reduceHeavyNesting.md)

---

[Back to Code Guide - TypeScript](https://github.com/UserBug/codeGuide/tree/v3/docs/typeScript)

[Back to Code Guide - Readme](https://github.com/UserBug/codeGuide/tree/v3)

---
Copyright © 2017 - 2027 Stas Kochenkov
