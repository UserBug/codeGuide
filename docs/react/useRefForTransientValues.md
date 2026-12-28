## React - Use useRef for transient values

A **transient value** is a value that changes very often and is not needed to build the markup,  
for example, mouse position, scroll position or timer ID.  
Store such values in `useRef` instead of `useState`.

Each change of the state starts a new render of the component.  
For events like `mousemove` or `scroll`, it can happen many times per second and make the page slow.  
Changing a ref does not start a render.

Use `useRef` for:

* Values that change very often (animation, coordinates).
* Values that are used only inside handlers (timer ID, flags).
* Direct changes of a DOM element, when a render on each change is too slow.

If the user should see the value in the markup, use `useState`.  
Do not read or change `ref.current` during render.

[react.dev - useRef](https://react.dev/reference/react/useRef)

##### ❌ BAD

```tsx
// The component renders again after each movement of the mouse
const MouseTracker = () => {
  const [stateX, setStateX] = useState(0);

  useEffect(() => {
    const handleMouseMove = (event: MouseEvent) => setStateX(event.clientX);

    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, []);

  return <div className={styles.dot} style={{ left: stateX }} />;
};
```

##### ✔ GOOD

```tsx
// The component renders only once
const MouseTracker = () => {
  const refDot = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleMouseMove = (event: MouseEvent) => {
      if (refDot.current) {
        refDot.current.style.transform = `translateX(${event.clientX}px)`;
      }
    };

    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, []);

  return <div data-testid="MouseTracker" ref={refDot} className={styles.dot} />;
};
```

**Automation:** code review and instructions for code agents (`AGENTS.md`)

Related: [Code Guide - React - Naming template for useState, useRef, useContext](https://github.com/UserBug/codeGuide/tree/v3/docs/react/namingTemplateForUseState.md)

---

[Back to Code Guide - React](https://github.com/UserBug/codeGuide/tree/v3/docs/react)

[Back to Code Guide - Readme](https://github.com/UserBug/codeGuide/tree/v3)

---
Copyright © 2017 - 2027 Stas Kochenkov
