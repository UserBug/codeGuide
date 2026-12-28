## React - Naming template for useState, useRef, useContext

To clearly identify the variables working with the state, ref or context, we should use prefixes:

* `useState` - `state***` and `setState***`
* `useRef` - `ref***`
* `useContext` - `context***`

##### ❌ BAD

```tsx
const [count, setCount] = useState(0);
const inputElement = useRef<HTMLInputElement>(null);
const theme = useContext(ThemeContext);
```

##### ✔ GOOD

```tsx
const useCountInput = () => {
  const [stateCount, setStateCount] = useState(0);
  const refInput = useRef<HTMLInputElement>(null);
  const contextTheme = useContext(ThemeContext);
  // ...
};
```

**Automation:** ESLint

```javascript
"no-restricted-syntax": [
  "error",
  {
    selector: "VariableDeclarator[init.callee.name='useState'] > ArrayPattern > Identifier:first-child:not([name=/^state/])",
    message: "Name of the state must start with 'state', for example [stateCount, setStateCount].",
  },
  {
    selector: "VariableDeclarator[init.callee.name='useState'] > ArrayPattern > Identifier:nth-child(2):not([name=/^setState/])",
    message: "Name of the state setter must start with 'setState', for example [stateCount, setStateCount].",
  },
  {
    selector: "VariableDeclarator[init.callee.name='useRef'] > Identifier.id:not([name=/^ref/])",
    message: "Name of the ref must start with 'ref', for example refInput.",
  },
  {
    selector: "VariableDeclarator[init.callee.name='useContext'] > Identifier.id:not([name=/^context/])",
    message: "Name of the context must start with 'context', for example contextTheme.",
  },
],
```

[eslint - no-restricted-syntax](https://eslint.org/docs/latest/rules/no-restricted-syntax)

---

[Back to Code Guide - React](https://github.com/UserBug/codeGuide/tree/v3/docs/react)

[Back to Code Guide - Readme](https://github.com/UserBug/codeGuide/tree/v3)

---
Copyright © 2017 Stanislav Kochenkov
