## Styles - Do not use inline styles

Inline styles have a big impact on application performance:

* To display them, the browser has to transform the string into a style for each item in each render
* An object in the `style` property is created again on each render, which breaks memoization of child components
* Styles are duplicated many times for many elements in the DOM
* The DOM tree increases many times in size

##### ❌ BAD

```tsx
const Container = ({ isOpen }: ContainerProps) => (
  <div style={{ color: textColor, display: isOpen ? 'block' : 'none' }} />
);
```

##### ✔ GOOD

```scss
.container {
  color: $MY_COLOR_VAR;
}
```

```tsx
import styles from './Container.module.scss';

const Container = ({ isOpen }: ContainerProps) => (
  <div data-testid="Container" className={styles.container} hidden={!isOpen} />
);
```

### Exceptions

* Values that are known only while the application is running and change very often (coordinates, animation).  
  Change them directly in the element:
  [Code Guide - React - Use useRef for transient values](https://github.com/UserBug/codeGuide/tree/v3/docs/react/useRefForTransientValues.md)
* React Native does not have CSS files. Use `StyleSheet.create` outside the component.

Related: [Code Guide - React - Reduce function re-creation](https://github.com/UserBug/codeGuide/tree/v3/docs/react/reduceFunctionsReCreation.md)

---

[Back to Code Guide - Styles](https://github.com/UserBug/codeGuide/tree/v3/docs/styles)

[Back to Code Guide - Readme](https://github.com/UserBug/codeGuide/tree/v3)

---
Copyright © 2017 - 2027 Stas Kochenkov
