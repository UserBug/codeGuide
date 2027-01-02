## Styles - Use global classes .RTL and .LTR

Use these classes to create different styles for each language direction  
(right-to-left, for example Arabic, and left-to-right, for example English).  
The styles of components should be separated from their structure.  
This helps to make fewer changes in JSX and to reuse components.  
Complex styles for different languages can be implemented with SCSS only.

##### ❌ BAD

```scss
.rtl {
    transform: rotate(90deg);
    transform-origin: center;
}

.rtl {
    transform: rotate(-90deg);
    transform-origin: center;
}
```

```tsx
render() {
    return (
      <Icon className={isRTL ? style.rtl : style.ltr} />
    );
}

```

##### ✔ GOOD

```scss
.icon {
  transform-origin: center;
}

:global(.RTL) .icon {
  transform: rotate(90deg);
}

:global(.LTR) .icon {
  transform: rotate(-90deg);
}
```

```tsx
const DirectionIcon = () => (
  <Icon data-testid="DirectionIcon" className={styles.icon} />
);
```

---

[Back to Code Guide - Styles](https://github.com/UserBug/codeGuide/tree/v3/docs/styles)

[Back to Code Guide - Readme](https://github.com/UserBug/codeGuide/tree/v3)

---
Copyright © 2017 - 2027 Stas Kochenkov 
