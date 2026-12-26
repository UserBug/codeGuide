## Naming convention - Variables, functions, CSS classes

Variables, functions, CSS classes should use CamelCase naming with lowercase first letter.

Exceptions have their own rules:

* [Global constants](https://github.com/UserBug/codeGuide/tree/v3/docs/namingConvention/constants.md)
* [JavaScript Classes and types](https://github.com/UserBug/codeGuide/tree/v3/docs/namingConvention/javaScriptClasses.md) (including React components)

[Google - JS Styleguide - Naming local variable names](https://google.github.io/styleguide/jsguide.html#naming-local-variable-names)  
[Mozilla - JS Styleguide - Variable naming](https://developer.mozilla.org/en-US/docs/MDN/Guidelines/Code_guidelines/JavaScript#variable_naming)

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
const orderTotal = calculateOrderTotal();
const shippingAddress = { city: 'Paris' };
let userName = 'Default name, which will be replaced';
const sendOrder = () => {};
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
Copyright © 2017 Stanislav Kochenkov
