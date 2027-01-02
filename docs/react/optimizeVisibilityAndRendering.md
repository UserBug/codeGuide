## React - Optimize visibility and rendering

The way you hide and show elements affects the speed of the page and memory usage.

### Large components that are toggled often

For example: menus, tabs, modal windows.  
Conditional rendering (`isOpen ? <Menu /> : null`) removes the component and creates it again each time.  
It is slow, and the state of the component is lost. Hide the component instead:

* **In React** (19.2 and newer) - use `<Activity mode="hidden">`.  
  It keeps the state and the DOM, and cleans up Effects, so timers and subscriptions created in them stop.
* **Outside of React** - use the `hidden` attribute.  
  It only hides the element: timers and subscriptions continue to work.

Conditional rendering is still the right choice if the component is small, opened rarely,  
or should start with a clean state. A hidden component continues to use memory.

[react.dev - Activity](https://react.dev/reference/react/Activity)  
[MDN - hidden](https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Global_attributes/hidden)

##### ❌ BAD

```tsx
const Dropdown = ({ isOpen }: DropdownProps) => (
  <div data-testid="Dropdown">
    {isOpen ? <LargeMenu /> : null}
  </div>
);
```

##### ✔ GOOD

```tsx
// React
const Dropdown = ({ isOpen }: DropdownProps) => (
  <div data-testid="Dropdown">
    <Activity mode={isOpen ? 'visible' : 'hidden'}>
      <LargeMenu />
    </Activity>
  </div>
);
```

```typescript
// Outside of React
const toggleMenu = (menu: HTMLElement, isOpen: boolean) => {
  menu.hidden = !isOpen;
};
```

### Long lists

* **Web** - use `content-visibility: auto`.  
  The browser skips drawing elements until the user scrolls to them.
* **React Native** - use `FlatList` instead of `ScrollView`.  
  The `removeClippedSubviews` property additionally detaches elements outside the screen.  
  **Attention:** it can cause [missing content](https://reactnative.dev/docs/optimizing-flatlist-configuration#removeclippedsubviews), mostly on iOS. If rows disappear, set it to `false`.

##### ✔ GOOD

```scss
.message {
  content-visibility: auto;
  contain-intrinsic-size: auto var(--MESSAGE_HEIGHT); // Expected height before the element is drawn
}
```

```tsx
const MessageList = ({ messages }: MessageListProps) => (
  <div data-testid="MessageList">
    {messages.map((message) => (
      <div key={message.id} className={styles.message}>
        <MessageContent message={message} />
      </div>
    ))}
  </div>
);
```

[MDN - content-visibility](https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Properties/content-visibility)  
[React Native - FlatList](https://reactnative.dev/docs/flatlist)

**Automation:** `AGENTS.md`

Related: [Code Guide - Styles - Do not use inline styles](https://github.com/UserBug/codeGuide/tree/v3/docs/styles/doNotUseInlineStyles.md)

---

[Back to Code Guide - React](https://github.com/UserBug/codeGuide/tree/v3/docs/react)

[Back to Code Guide - Readme](https://github.com/UserBug/codeGuide/tree/v3)

---
Copyright © 2017 - 2027 Stas Kochenkov
