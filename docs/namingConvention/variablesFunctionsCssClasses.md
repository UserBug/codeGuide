## Naming convention - Variables, functions, CSS classes

Variables, functions, and CSS classes should use camelCase: the first letter is always in lowercase.

Exceptions have their own rules:

* [Global constants](https://github.com/UserBug/codeGuide/tree/v3/docs/namingConvention/constants.md)
* [TypeScript Classes and types](https://github.com/UserBug/codeGuide/tree/v3/docs/namingConvention/typeScriptClasses.md) (including React components)

[Google - TS Styleguide - Rules by identifier type](https://google.github.io/styleguide/tsguide.html#rules-by-identifier-type)  
[Mozilla - JS Styleguide - Variable names](https://developer.mozilla.org/en-US/docs/MDN/Writing_guidelines/Code_style_guide/JavaScript#variable_names)

##### ❌ BAD

```typescript
const OrderTotal = calculateOrderTotal();
const shipping_address = { city: 'Paris' };
let USER_NAME = 'Default name, which will be replaced';
const SEND_ORDER = () => {};
```

```css
.someCSSClass {}
```

##### ✔ GOOD

```typescript
const shippingAddress = { city: 'Paris' };
let userName = 'Default name, which will be replaced';
const sendOrder = () => {
  const orderTotal = calculateOrderTotal();
};
```

```css
.someCssClass {}
```

**Automation:** ESLint, see the [common naming configuration](https://github.com/UserBug/codeGuide/tree/v3/docs/namingConvention/README.md#eslint-configuration).  
CSS class names are checked during code review.

---

[Back to Code Guide - Naming convention](https://github.com/UserBug/codeGuide/tree/v3/docs/namingConvention)

[Back to Code Guide - Readme](https://github.com/UserBug/codeGuide/tree/v3)

---
Copyright © 2017 - 2027 Stas Kochenkov
