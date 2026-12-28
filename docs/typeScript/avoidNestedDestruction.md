## TypeScript - Avoid nested destructuring

Retrieving a value from a deep level of an object using destructuring syntax  
has a number of undesirable consequences:

* Finding the paths used to get values from objects in a project is very difficult.
* It is difficult to create scripts that analyze and modify the codebase.
* If one of the levels is empty, the code fails with an error.

Destructure one level at a time and use optional chaining (`?.`) for deep paths.

##### ❌ BAD

```typescript
const { user: { profile: { address: { city, street } } } } = userResponse;
```

##### ✔ GOOD

```typescript
const { user } = userResponse;
const { city, street } = user?.profile?.address || {};
```

**Automation:** ESLint

```javascript
"no-restricted-syntax": ["error", {
  selector: "ObjectPattern > Property > :matches(ObjectPattern, AssignmentPattern[left.type='ObjectPattern'])",
  message: "Avoid nested destructuring. Destructure one level at a time or use optional chaining (?.).",
}],
```

[eslint - no-restricted-syntax](https://eslint.org/docs/latest/rules/no-restricted-syntax)

---

[Back to Code Guide - TypeScript](https://github.com/UserBug/codeGuide/tree/v3/docs/typeScript)

[Back to Code Guide - Readme](https://github.com/UserBug/codeGuide/tree/v3)

---
Copyright © 2017 - 2027 Stas Kochenkov
