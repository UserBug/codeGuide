## TypeScript - Prefer type and interface over enum

In TypeScript, describe data with `type` or `interface`. Do not use `enum`.

Why not `enum`?

* Types are removed during compilation. Enum stays in the bundle as a JavaScript object.
* Enum has to be imported in each file where its value is used.  
  With `type` you write a simple string, and the editor suggests and checks all possible values.
* Node.js can run TypeScript files without compilation, but only if they do not contain `enum`.

`type` or `interface`?

Both are allowed, and both are removed during compilation. For the shape of an object, choose the one you prefer.  
In some cases only one of them works:

* Use `type` for a list of possible values and other unions: `"small" | "large"`.
* Use `interface` to extend types of a third-party library.

**Attention:** two interfaces with the same name are silently merged into one, which can hide a mistake.

[TypeScript - Differences Between Type Aliases and Interfaces](https://www.typescriptlang.org/docs/handbook/2/everyday-types.html#differences-between-type-aliases-and-interfaces)  
[Node.js - TypeScript features](https://nodejs.org/api/typescript.html)

##### ❌ BAD

```tsx
export enum ButtonSize {
  SMALL = 'small',
  LARGE = 'large',
}

export type ButtonProps = {
  size: ButtonSize;
  label: string;
};

// Each file with this button has to import the enum
import { ButtonSize } from './buttonTypes';

const SaveButton = () => <Button size={ButtonSize.SMALL} label="Save" />;
```

##### ✔ GOOD

```tsx
export type ButtonSize = 'small' | 'large';

export interface ButtonProps {
  size: ButtonSize;
  label: string;
}

// Type is also allowed for objects
export type LinkProps = {
  url: string;
  label: string;
};

// No additional imports are required
const SaveButton = () => <Button data-testid="SaveButton" size="small" label={translate('SAVE')} />;
```

**Automation:** ESLint

```javascript
"no-restricted-syntax": ["error", {
  selector: "TSEnumDeclaration",
  message: "Use a type with a list of possible values instead of enum.",
}],
```

[eslint - no-restricted-syntax](https://eslint.org/docs/latest/rules/no-restricted-syntax)

---

[Back to Code Guide - TypeScript](https://github.com/UserBug/codeGuide/tree/v3/docs/typeScript)

[Back to Code Guide - Readme](https://github.com/UserBug/codeGuide/tree/v3)

---
Copyright © 2017 - 2027 Stas Kochenkov
