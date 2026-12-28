## React - Destructure props on one level

Props are arguments of the component.  
Take them by name in the first line, in the same way as in any other function:  
[Code Guide - TypeScript - Use named arguments](https://github.com/UserBug/codeGuide/tree/v3/docs/typeScript/useDestructuringInFunctionsArguments.md)

Benefits:

* The first line shows all data that the component receives from outside.
* Default values are set in the same place. React 19 does not support `defaultProps` in functional components.
* Dependencies of hooks become exact: `[onChange]` instead of `[props]`.
* It is easy to see that the component has too many props and should be divided.

Rules:

* Destructure only one level. Nested destructuring hides the source of the value.
* Do not modify props and values inside them.
* Use [prefixes for state, ref and context](https://github.com/UserBug/codeGuide/tree/v3/docs/react/namingTemplateForUseState.md).  
  They help to distinguish props from data created inside the component.

##### ❌ BAD

```tsx
const UserCard = ({ user: { profile: { address: { city } } } }: UserCardProps) => (
  <div data-testid="UserCard">{city}</div>
);
```

##### ❌ BAD

```tsx
const CountButton = (props: CountButtonProps) => {
  const [stateCount, setStateCount] = useState(0);
  const handleClick = useCallback(() => {
    setStateCount((prevCount) => prevCount + 1);
    props.onChange();
  }, [props]); // "props" is a new object on each render, so the function is created again

  return <button onClick={handleClick}>{props.label} {stateCount}</button>;
};
```

##### ✔ GOOD

```tsx
const CountButton = ({ label = translate('COUNT'), onChange }: CountButtonProps) => {
  const [stateCount, setStateCount] = useState(0);
  const handleClick = useCallback(() => {
    setStateCount((prevCount) => prevCount + 1);
    onChange();
  }, [onChange]);

  return (
    <button data-testid="CountButton" onClick={handleClick}>
      {label} {stateCount}
    </button>
  );
};
```

**Automation:** ESLint, nested destructuring is checked by the configuration from
[Avoid nested destructuring](https://github.com/UserBug/codeGuide/tree/v3/docs/typeScript/avoidNestedDestruction.md)

---

[Back to Code Guide - React](https://github.com/UserBug/codeGuide/tree/v3/docs/react)

[Back to Code Guide - Readme](https://github.com/UserBug/codeGuide/tree/v3)

---
Copyright © 2017 - 2027 Stas Kochenkov
