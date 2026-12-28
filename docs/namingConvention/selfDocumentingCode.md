## Naming convention - Self-documenting code

Code should be understandable without external documentation or comments.

* Comments become outdated, because nothing checks that they still match the code.
* Comments are removed from the production bundle.  
  Names of functions and variables are kept in Source Maps  
  (files which connect the compressed production code with the original one).
* If an error happens in production, a stack trace with `calculateMonthlyRevenue`  
  is much more useful than a stack trace with `processData` or `func1`.

A comment is still helpful when it explains **why** the code was written in this way.  
It should not repeat **what** the code does.

Related: [Code Guide - Software engineering principles - Clean Code](https://github.com/UserBug/codeGuide/tree/v3/docs/principles/softwareEngineeringPrinciples.md#clean-code)

##### ❌ BAD

```typescript
// function to calculate final value
const process = ({ d, t }: { d: any[]; t: number }) => {
  // f is the filtered list
  const f = d.filter((i) => i.s === 'active');

  // r is the result sum
  let r = 0;
  for (const i of f) {
    r += i.v;
  }

  // return result with tax
  return r * (1 + t);
};
```

##### ✔ GOOD

```typescript
type RevenueParams = { transactions: Transaction[]; taxRate: number };

const calculateActiveRevenueWithTax = ({ transactions, taxRate }: RevenueParams) => {
  const activeTransactions = transactions.filter(({ status }) => status === 'active');
  const activeRevenue = activeTransactions.reduce((sum, { amount }) => sum + amount, 0);

  return activeRevenue * (1 + taxRate);
};
```

**Automation:** code review and instructions for code agents (`AGENTS.md`)

---

[Back to Code Guide - Naming convention](https://github.com/UserBug/codeGuide/tree/v3/docs/namingConvention)

[Back to Code Guide - Readme](https://github.com/UserBug/codeGuide/tree/v3)

---
Copyright © 2017 - 2027 Stas Kochenkov
