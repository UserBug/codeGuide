## React - Reduce function re-creation

In the body of a functional component, each function, object, and array is created again during each render.  
React compares props by reference, so a new object is always different, even if its content is the same.  
As a result, memoized child components will render again without a need.

* **Static data and functions** - move them outside the component.
* **Handlers** that depend on props or state - use `useCallback`.
* **Objects and arrays** that depend on props or state - use `useMemo`.
* Do not create functions that return markup (render props) inside functional components.

[react.dev - useCallback](https://react.dev/reference/react/useCallback)  
[react.dev - useMemo](https://react.dev/reference/react/useMemo)

Related: [Code Guide - React - Memoize large components](https://github.com/UserBug/codeGuide/tree/v3/docs/react/memorizeLargeComponents.md)

##### ❌ BAD

```tsx
const RoleSelect = ({ userId, onSelect }: RoleSelectProps) => {
  const handleCancel = () => onSelect(null); // New function on each render

  return (
    <RoleList
      data-testid="RoleSelect"
      roles={['Admin', 'User', 'Guest']} // New array on each render
      filter={{ userId }} // New object on each render
      onRoleClick={(role) => onSelect(role)} // New function on each render
      onCancel={handleCancel}
    />
  );
};
```

##### ✔ GOOD

```tsx
const ROLES = ['Admin', 'User', 'Guest'];

const RoleSelect = ({ userId, onSelect }: RoleSelectProps) => {
  const roleFilter = useMemo(() => ({ userId }), [userId]);
  const handleCancel = useCallback(() => onSelect(null), [onSelect]);

  return (
    <RoleList
      data-testid="RoleSelect"
      roles={ROLES}
      filter={roleFilter}
      onRoleClick={onSelect}
      onCancel={handleCancel}
    />
  );
};
```

**Automation:** ESLint (partially).

```javascript
"react-perf/jsx-no-new-function-as-prop": "error",
"react-perf/jsx-no-new-object-as-prop": "error",
"react-perf/jsx-no-new-array-as-prop": "error",
```

[eslint-plugin-react-perf](https://github.com/cvazac/eslint-plugin-react-perf)

In new projects this can be automated by [React Compiler](https://react.dev/learn/react-compiler).

---

[Back to Code Guide - React](https://github.com/UserBug/codeGuide/tree/v3/docs/react)

[Back to Code Guide - Readme](https://github.com/UserBug/codeGuide/tree/v3)

---
Copyright © 2017 - 2027 Stas Kochenkov
