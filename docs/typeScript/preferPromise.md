## TypeScript - Prefer Promise

Prefer Promise and Async functions instead of Callbacks.  
Async functions as a very powerful tool of TypeScript.   
Each Promise creates a new Microtask which can be executed in the Microtask queue of the Event Loop.   
This architecture allows split calculations on "independent" tasks and does not block the whole Event Loop.   
Callbacks in some cases can create synchronous chains that block the user interface.

[MDN - Using microtasks in JavaScript](https://developer.mozilla.org/en-US/docs/Web/API/HTML_DOM_API/Microtask_guide)

Related:  
[Code Guide - Async](https://github.com/UserBug/codeGuide/tree/v3/docs/async)  
[Code Guide - Split Code - Move Out Nested callbacks](https://github.com/UserBug/codeGuide/tree/v3/docs/splitCode/moveOutNestedCallbacks.md)

##### ❌ BAD

```typescript
type CalculateTotalParams = {
    price: number;
    count: number;
    onComplete: (total: number | null, totalError?: unknown) => void;
};

const calculateTotal = ({price, count, onComplete}: CalculateTotalParams) => {
    const orderPrice = price * count;
    const handleTaxRate = (taxRate: number, taxRateError?: Error) => {
        if (taxRateError) {
            onComplete(null, taxRateError);
        } else {
            onComplete(orderPrice * taxRate);
        }
    };
    readTaxRateWithCallback(handleTaxRate);
};

const calculateTotal = ({price, count, onComplete}: CalculateTotalParams) => {
    fetchTaxRate()
        .then((taxRate) => {
            onComplete(price * count * taxRate);
        })
        .catch((taxRateError) => {
            onComplete(null, taxRateError);
        });
};
```

##### ✔ GOOD

```typescript
// Old API with callbacks is wrapped only once
const readTaxRate = () => (
    new Promise<number>((resolve, reject) => {
        readTaxRateWithCallback((taxRate, taxRateError) => {
            if (taxRateError) {
                reject(taxRateError);
            } else {
                resolve(taxRate);
            }
        });
    })
);

const calculateTotal = async ({price, count}: {price: number; count: number}) => {
    const taxRate = await readTaxRate();
    return price * count * taxRate;
};
```

---

[Back to Code Guide - TypeScript](https://github.com/UserBug/codeGuide/tree/v3/docs/typeScript)

[Back to Code Guide - Readme](https://github.com/UserBug/codeGuide/tree/v3)

---
Copyright © 2017 Stanislav Kochenkov
