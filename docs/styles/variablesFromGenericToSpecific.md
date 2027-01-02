## Styles - Variables from Generic to Specific

Using 3 levels of abstraction for style variables has many benefits:

* There are fewer duplicate styles.
* The design system is standardized.
* The purpose of each variable is clearly described.
* Variables are easy to find, because they are collected in one place.
* It is possible to see all values at once.
* The system of styles is easier to understand.
* It is easy for the designer to change values.
* It is hard for an engineer to hide nonstandard styles.
* Inconsistent values, or too many different values, are immediately visible.

#### Level 1 - Values

Contains only absolute values.

* Stores only values
* Variables should NOT be used directly in component styles

__Name pattern__: `Adjective` `What is it?`

```
MAIN_FONT
XL_INDENT
BOLD_FONT
RED_COLOR
```

#### Level 2 - Purpose

Describes the purpose of each value.

* Takes values only from "Level 1 - Values"
* Variables can be used directly in component styles

__Name pattern__: `Where will it be used?` `Adjective` `What is it?`

```
ROW_MAIN_FONT
BLOCK_HORIZONTAL_INDENT
LINK_BOLD_FONT
ERROR_TEXT_COLOR
```

#### Level 3 - Component

Describes UI component styles.

* Takes values only from "Level 2 - Purpose"
* Variables can be used directly in component styles

__Name pattern__: `Component` `Where will it be used?` `Adjective` `What is it?`

```
MENU_ROW_MAIN_FONT
ARTICLE_BLOCK_HORIZONTAL_INDENT
LINK_BOLD_FONT
ERROR_POPUP_TEXT_COLOR
```

##### ❌ BAD

```css
:root {
    --RED: #c15454;
    --YELLOW:  #aeae00;
    --SIZE: 200px;
}

.button {
  color: var(--RED);
  background: var(--YELLOW);
  border: #333333;
  height: 20px;
  width: var(--SIZE);
}
```

```typescript
const root = {
    RED: "#c15454",
    YELLOW: "#aeae00",
    SIZE: "200px",
};

const button = {
  color: root.RED,
  background: root.YELLOW,
  border: "#333333",
  height: "20px",
  width: root.SIZE,
}
```

##### ✔ GOOD

```scss
// theme/colors.css
:root {
  // Level 1 - Values
  --MAIN_RED_COLOR: #c15454;
  --LIGHT_RED_COLOR: #e19494;
  --DARK_RED_COLOR: #4e2222;
  --MAIN_YELLOW_COLOR: #aeae00;

  // Level 2 - Purpose
  --ERROR_COLOR: var(--MAIN_RED_COLOR);
  --ERROR_BORDER_COLOR: var(--LIGHT_RED_COLOR);
  --ERROR_BACKGROUND_COLOR: var(--LIGHT_RED_COLOR);
}
```

```scss
// theme/sizes.css
:root {
  --S_SIZE: 5px;
  --M_SIZE: 10px;
  --L_SIZE: 20px;
  --XL_SIZE: 40px;

  --ROW_HEIGHT: var(--L_SIZE);
  --ROW_VERTICAL_INDENT: var(--M_SIZE);
  --ROW_HORIZONTAL_INDENT: var(--S_SIZE);
  --BUTTON_HEIGHT: var(--L_SIZE);
}
```

```scss
// components/button.css
.button {
  height: var(--BUTTON_HEIGHT);
}
```

```scss
// components/submitButton.css
.submitButton {
  // Level 3 - Components
  --SUBMIT_BUTTON_HEIGHT: var(--BUTTON_HEIGHT);
  
  height: var(--SUBMIT_BUTTON_HEIGHT);
  line-height: var(--SUBMIT_BUTTON_HEIGHT);
}

.errorPopup {
  // Level 3 - Components
  --ERROR_POPUP_TEXT_COLOR: var(--ERROR_COLOR);
  --ERROR_POPUP_BORDER_COLOR: var(--ERROR_BORDER_COLOR);

  color: var(--ERROR_POPUP_TEXT_COLOR);
  border-color: var(--ERROR_POPUP_BORDER_COLOR);
}
```

```typescript
// theme/colors.ts

// Level 1 - Values
const MAIN_RED_COLOR = "#c15454";
const LIGHT_RED_COLOR = "#e19494";

// Level 2 - Purpose
export const ERROR_COLOR = MAIN_RED_COLOR;
export const ERROR_BORDER_COLOR = LIGHT_RED_COLOR;
export const ERROR_BACKGROUND_COLOR = LIGHT_RED_COLOR;
```

```typescript
// theme/sizes.ts

// Level 1 - Values
const S_SIZE = 5;
const M_SIZE = 10;
const L_SIZE = 20;

// Level 2 - Purpose
export const ROW_HEIGHT = L_SIZE;
export const ROW_VERTICAL_INDENT = M_SIZE;
export const ROW_HORIZONTAL_INDENT = S_SIZE;
export const BUTTON_HEIGHT = L_SIZE;
```

```typescript
// components/button.style.ts
import { BUTTON_HEIGHT } from "../theme/sizes";

export const BUTTON_STYLE = {
  // Level 3 - Components
  height: BUTTON_HEIGHT,
};
```

```typescript
// components/submitButton.style.ts
import { ERROR_BORDER_COLOR, ERROR_COLOR } from "../theme/colors";
import { BUTTON_HEIGHT } from "../theme/sizes";

export const SUBMIT_BUTTON_STYLE = {
  // Level 3 - Components
  height: BUTTON_HEIGHT,
  lineHeight: BUTTON_HEIGHT,
};

export const ERROR_POPUP_STYLE = {
  // Level 3 - Components
  color: ERROR_COLOR,
  borderColor: ERROR_BORDER_COLOR,
};
```

---

[Back to Code Guide - Styles](https://github.com/UserBug/codeGuide/tree/v3/docs/styles)

[Back to Code Guide - Readme](https://github.com/UserBug/codeGuide/tree/v3)

---
Copyright © 2017 - 2027 Stas Kochenkov 
