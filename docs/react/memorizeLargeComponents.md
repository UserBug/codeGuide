## React - Memoize large components

By default, a component renders again each time its parent renders, even if its props have not changed.  
For small components, this is fast and not a problem.  
For large components, it can cause a visible delay, and they should be memoized with `React.memo`.

Memoization also has a price: React has to save previous props and compare them on each render.  
Therefore, do not memoize all components, only those that really need it.

A component needs memoization if:

* It receives the same props most of the time.
* It is inside a parent that is updated often.
* It is used in a list or repeated many times.
* It is slow to render: large markup, complex calculations, many children.

Best candidates:

* **Complex forms** - typing in one input should not render the whole form.
* **Data visualization** - charts, graphs and large tables.
* **Page sections** - for example, a sidebar that does not depend on the main content.
* **Items of long lists** - usually together with `useCallback`.

`React.memo` compares props by reference.  
It works only if the parent does not create new functions, objects and arrays on each render:  
[Code Guide - React - Reduce function re-creation](https://github.com/UserBug/codeGuide/tree/v3/docs/react/reduceFunctionsReCreation.md)

If [React Compiler](https://react.dev/learn/react-compiler) is enabled in your project,
manual memoization is needed only in special cases.

[react.dev - memo](https://react.dev/reference/react/memo)

##### ❌ BAD

```tsx
// Renders again after each change in the parent, even if "sales" has not changed
const SalesChart = ({ sales }: SalesChartProps) => {
  const chartPoints = calculateChartPoints(sales); // Slow calculation
  return <Chart data-testid="SalesChart" points={chartPoints} />;
};

export default SalesChart;
```

##### ✔ GOOD

```tsx
// Renders again only if "sales" has changed
const SalesChart = ({ sales }: SalesChartProps) => {
  const chartPoints = calculateChartPoints(sales);
  return <Chart data-testid="SalesChart" points={chartPoints} />;
};

export default React.memo(SalesChart);
```

**Automation:** code review and instructions for code agents (`AGENTS.md`)

In new projects this can be automated by [React Compiler](https://react.dev/learn/react-compiler).

---

[Back to Code Guide - React](https://github.com/UserBug/codeGuide/tree/v3/docs/react)

[Back to Code Guide - Readme](https://github.com/UserBug/codeGuide/tree/v3)

---
Copyright © 2017 - 2027 Stas Kochenkov
