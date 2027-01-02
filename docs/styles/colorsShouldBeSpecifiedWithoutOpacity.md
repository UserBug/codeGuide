## Styles - Colors should be specified without opacity

Transparency makes the color dependent on the background.  
Therefore, different combinations of colors can lead to visual bugs.

##### ❌ BAD

```scss
$DARK_COLOR: rgba(#000000, .6);
```

```typescript
const DARK_COLOR = 'rgba(0, 0, 0, 0.8)';
```

##### ✔ GOOD

```scss
$DARK_COLOR: #222222;
```

```typescript
const DARK_COLOR = 'rgba(50, 50, 50)';
```

---

[Back to Code Guide - Styles](https://github.com/UserBug/codeGuide/tree/v3/docs/styles)

[Back to Code Guide - Readme](https://github.com/UserBug/codeGuide/tree/v3)

---
Copyright © 2017 - 2027 Stas Kochenkov 
