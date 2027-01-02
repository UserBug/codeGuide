## Styles - Use CSS variables

If the requirements of your project allow you to use native CSS variables, use them.  
This will allow you to:

* Store style constants in one place
* Change styles dynamically with CSS

[MDN - Using CSS custom properties (variables)](https://developer.mozilla.org/en-US/docs/Web/CSS/Guides/Cascading_variables/Using_custom_properties)

```scss
// theme/colors.scss
:root {
  --PRIMARY_DARK_COLOR: #213943;
  --PRIMARY_LIGHT_COLOR: #78909c;
  --PRIMARY_VERY_LIGHT_COLOR: #a7c0cd;
}

$PRIMARY_DARK_COLOR: var(--PRIMARY_DARK_COLOR);
$PRIMARY_LIGHT_COLOR: var(--PRIMARY_LIGHT_COLOR);
$PRIMARY_VERY_LIGHT_COLOR: var(--PRIMARY_VERY_LIGHT_COLOR);
```

---

[Back to Code Guide - Styles](https://github.com/UserBug/codeGuide/tree/v3/docs/styles)

[Back to Code Guide - Readme](https://github.com/UserBug/codeGuide/tree/v3)

---
Copyright © 2017 - 2027 Stas Kochenkov 
