## TypeScript - Use only English in code

To display text in a local language, use a translation function.

Benefits:

* Eliminates any issues with the encoding of files.
* Immediately adds the ability to localize the product.
* Allows you to easily edit any output text without changing the code.
* Reduces the size of the bundle.
* Comments in English show respect for all other engineers.

##### ❌ BAD

```typescript
/**
 * Показати помилку, якщо сторінка недоступна
 */
const renderAlert = () => (
        'الصفحة المطلوبة غير متاحة'
    );

const renderWarning = () => (
    'The field did not pass validation'
);
```

##### ✔ GOOD

```typescript
/**
 * Show an error if the page is not available
 */
const renderAlert = () => (
        translate('ERROR_PAGE_NOT_AVAILABLE')
    );

const renderWarning = () => (
    translate('FIELD_DID_NOT_PASS_VALIDATION')
);
```

---

[Back to Code Guide - TypeScript](https://github.com/UserBug/codeGuide/tree/v3/docs/typeScript)

[Back to Code Guide - Readme](https://github.com/UserBug/codeGuide/tree/v3)

---
Copyright © 2017 - 2027 Stas Kochenkov 
