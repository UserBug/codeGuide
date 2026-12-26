## JavaScript - Prefer single return

It will be a single place you have to look to trace backwards and figure out what a function returns.  
Easier to debug and easier to modify.  
Multiple returns create interrupts in function execution,  
making it harder to find unused code.

[airbnb - single return vs multiple returns](https://github.com/airbnb/javascript/issues/761)  
[Anthony Steele - Single Return Law](https://www.anthonysteele.co.uk/TheSingleReturnLaw.html)

##### ❌ BAD

```javascript
const sayMyName = (who) => {
    if (who === 'David Guetta') {
        return `${who}: Say my name, say my name\n If you love me, let me hear you.`;
    } else if (who === 'Breaking Bad') {
        return `${who}: You all know exactly who I am. Say my name.`;
    }
    return `${who}: I do not know.`;
};
```

##### ✔ GOOD

```javascript
const sayMyName = (who) => {
    let partOfText = `${who}: I do not know.`;
    if (who === 'David Guetta') {
        partOfText = `${who}: Say my name, say my name\n If you love me, let me hear you.`;
    } else if (who === 'Breaking Bad') {
        partOfText = `${who}: You all know exactly who I am. Say my name.`;
    }
    return partOfText;
};
```

### Exception - Guard clauses

**Guard clause** is a short check at the very beginning of a function,  
which stops the function when there is nothing to do.  
It is allowed, because it removes one level of nesting from the whole function.

* Guard clauses should be placed only at the beginning, before the main logic.
* The main logic after them should still have a single return.

##### ✔ GOOD

```javascript
const calculateDiscount = (order) => {
    if (!order || order.products.length === 0) return 0;

    let discount = 0;
    if (order.total > 100) {
        discount = order.total * 0.1;
    }
    return discount;
};
```

Related: [Code Guide - Split Code - Reduce Heavy nesting](https://github.com/UserBug/codeGuide/tree/v3/docs/splitCode/reduceHeavyNesting.md)

##### Opposite opinion

[Szymon Krajewski - Why should you return early?](https://szymonkrajewski.pl/why-should-you-return-early/)  
[Early exit - most common deviation from structured programming](https://en.wikipedia.org/wiki/Structured_programming#Early_exit)

---

[Back to Code Guide - JavaScript](https://github.com/UserBug/codeGuide/tree/v3/docs/javaScript)

[Back to Code Guide - Readme](https://github.com/UserBug/codeGuide/tree/v3)

---
Copyright © 2017 Stanislav Kochenkov
