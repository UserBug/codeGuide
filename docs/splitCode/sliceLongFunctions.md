## Split Code - Slice Long Functions

Long functions most often indicate the presence of a sequence of
[Imperative programming](https://en.wikipedia.org/wiki/Imperative_programming) in them,  
it can be difficult to understand the long chain of sequential instructions.
It is recommended to separate sequential instructions into logical blocks  
and bring them into separate functions.  
The maximum length of a function is 100 lines, but most functions should be much shorter.  
You can choose the number that best suits your project, but the number must be hard-defined.

**Exception:** test files (`*.test.ts`, `*.test.tsx`, `*.test.js`) do not have this limit.  
Blocks `describe` and `it` often need long preparation, which is easier to read in one place.

"Clean Code" by Robert C. Martin, first edition (2008):  
_In the eighties we used to say that a function should be no bigger than a screen-full.  
Of course we said that at a time when VT100 screens were 24 lines by 80 columns,  
and our editors used 4 lines for administrative purposes.  
Nowadays with a cranked-down font and a nice big monitor,  
you can fit 150 characters on a line and a 100 lines or more on a screen.  
Lines should not be 150 characters long.  
Functions should not be 100 lines long.  
Functions should hardly ever be 20 lines long._

The number of lines is only a signal. Extract a function when its name explains the purpose better than the code itself.

[Martin Fowler - Function Length](https://martinfowler.com/bliki/FunctionLength.html)  
[Robert C. Martin and John Ousterhout - Discussion about method length](https://github.com/johnousterhout/aposd-vs-clean-code#method-length)

##### ❌ BAD

```typescript
const processOrder = ({ order, user }: OrderParams) => {
  // Validation
  if (!user.email || !user.address) throw new Error('User contacts are not set');
  if (order.products.length === 0) throw new Error('Order is empty');

  // Calculation
  let subtotal = 0;
  for (const product of order.products) {
    subtotal += product.price * product.quantity;
  }
  const tax = subtotal * 0.2;
  const shipping = subtotal > 100 ? 0 : 15;

  // Formatting
  return {
    orderId: order.id,
    customer: user.name,
    total: subtotal + tax + shipping,
  };
};
```

##### ✔ GOOD

```typescript
// Each logical block is moved to a separate function with a clear name
const validateOrder = ({ order, user }: OrderParams) => {
  if (!user.email || !user.address) throw new Error('User contacts are not set');
  if (order.products.length === 0) throw new Error('Order is empty');
};

const calculateOrderTotal = ({ products }: { products: Product[] }) => {
  const subtotal = products.reduce((sum, { price, quantity }) => sum + price * quantity, 0);
  const tax = subtotal * TAX_RATE;
  const shipping = subtotal > FREE_SHIPPING_LIMIT ? 0 : SHIPPING_PRICE;
  return subtotal + tax + shipping;
};

// The main function only describes the sequence of steps
const processOrder = ({ order, user }: OrderParams) => {
  validateOrder({ order, user });

  return {
    orderId: order.id,
    customer: user.name,
    total: calculateOrderTotal({ products: order.products }),
  };
};
```

**Automation:** ESLint

```javascript
{
  rules: {
    "max-lines-per-function": ["error", { max: 100, skipBlankLines: true, skipComments: true }],
  },
},
{
  files: ["**/*.test.{js,ts,tsx}"],
  rules: { "max-lines-per-function": "off" },
},
```

[eslint - max-lines-per-function](https://eslint.org/docs/latest/rules/max-lines-per-function)

Related: [Code Guide - Exceptions - Handle large blocks of legacy code](https://github.com/UserBug/codeGuide/tree/v3/docs/exceptions/README.md#handle-large-blocks-of-legacy-code)

---

[Back to Code Guide - Split Code](https://github.com/UserBug/codeGuide/tree/v3/docs/splitCode)

[Back to Code Guide - Readme](https://github.com/UserBug/codeGuide/tree/v3)

---
Copyright © 2017 Stanislav Kochenkov
