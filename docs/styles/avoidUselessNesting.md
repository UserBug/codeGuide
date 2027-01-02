## Styles - Avoid useless nesting

##### ❌ BAD

```scss
.myComponent {
    & > .focused {

    }
}
```

##### ✔ GOOD

```scss
.myComponent .focused {

}
```

---

[Back to Code Guide - Styles](https://github.com/UserBug/codeGuide/tree/v3/docs/styles)

[Back to Code Guide - Readme](https://github.com/UserBug/codeGuide/tree/v3)

---
Copyright © 2017 - 2027 Stas Kochenkov 
