## React Component testing - Do not test Snapshots

Comparing the two parts of the markup can only reveal that they are not the same.  
In most cases, the user doesn't care about the markup. is it ```<div>``` or ```<span>```.  
First of all, tests should check the correctness of behavior and logic of interaction with components.  
Tests based on Snapshots will fail if a minor change is made,  
although the behavior of the component remains correct.

##### ❌ BAD

```tsx
describe('Counter', () => {
  it('matches snapshot', () => {
    const { container } = render(<Counter />);
    expect(container).toMatchSnapshot();
  });
});
```

##### ✔ GOOD

```tsx
describe('Counter', () => {
  it('increases the value after click', () => {
    render(<Counter />);

    fireEvent.click(screen.getByTestId('CounterIncrementButton'));

    expect(screen.getByTestId('CounterValue')).toHaveTextContent('1');
  });
});
```

**Automation:** ESLint

```javascript
"jest/no-restricted-matchers": ["error", {
  toMatchSnapshot: "Do not use snapshots. Test behavior, not markup.",
  toMatchInlineSnapshot: "Do not use snapshots. Test behavior, not markup.",
}],
```

[eslint-plugin-jest - no-restricted-matchers](https://github.com/jest-community/eslint-plugin-jest/blob/main/docs/rules/no-restricted-matchers.md)

---

[Back to Code Guide - React Component testing](https://github.com/UserBug/codeGuide/tree/v3/docs/reactComponentTesting)

[Back to Code Guide - Readme](https://github.com/UserBug/codeGuide/tree/v3)

---
Copyright © 2017 Stanislav Kochenkov
