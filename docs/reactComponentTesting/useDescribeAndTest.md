## React Component testing - Use describe and test

Each test file should have one root `describe` function as a container for all its tests.  
It shows which component or function is tested, and groups results in the report.

* Use the name of the component or function as the name of `describe`.
* Use `it` inside `describe` and describe the expected behavior: "shows an error if the name is empty".

[Jest - describe](https://jestjs.io/docs/api#describename-fn)

##### ❌ BAD

```typescript
test('adds numbers', () => {
  expect(calculateSum([1, 1])).toBe(2);
});
```

##### ✔ GOOD

```typescript
describe('calculateSum', () => {
  it('adds numbers', () => {
    expect(calculateSum([1, 1])).toBe(2);
  });
});
```

**Automation:** ESLint

```javascript
"jest/require-top-level-describe": "error",
```

[eslint-plugin-jest - require-top-level-describe](https://github.com/jest-community/eslint-plugin-jest/blob/main/docs/rules/require-top-level-describe.md)

---

[Back to Code Guide - React Component testing](https://github.com/UserBug/codeGuide/tree/v3/docs/reactComponentTesting)

[Back to Code Guide - Readme](https://github.com/UserBug/codeGuide/tree/v3)

---
Copyright © 2017 - 2027 Stas Kochenkov
