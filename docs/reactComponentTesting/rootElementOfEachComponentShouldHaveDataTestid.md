## React Component testing - Root element of each component should have "data-testid"

* **Web (React)** - use `data-testid`.
* **Mobile (React Native)** - use `testID`.

The default value should be the same as the name of the component.  
Names of important elements inside should start with the name of the component, for example `UserCardSaveButton`.

This practice allows you to:

* Easily distinguish component blocks in HTML during debugging.
* Search for elements only inside one component, for example, the "Save" button inside "UserCard".
* Make End-to-End testing more stable, because tests do not depend on CSS classes and markup.

[testing-library - ByTestId](https://testing-library.com/docs/queries/bytestid/)

##### ❌ BAD

```tsx
const UserCard = ({ name }: UserCardProps) => (
  <div className={styles.card}>{name}</div>
);
```

##### ✔ GOOD

```tsx
// Web
type UserCardProps = {
  name: string;
  'data-testid'?: string;
};

const UserCard = ({ name, 'data-testid': testId = 'UserCard' }: UserCardProps) => (
  <div data-testid={testId} className={styles.card}>{name}</div>
);
```

```tsx
// React Native
type UserCardProps = {
  name: string;
  testID?: string;
};

const UserCard = ({ name, testID = 'UserCard' }: UserCardProps) => (
  <View testID={testID} style={styles.card}>
    <Text>{name}</Text>
  </View>
);
```

**Automation:** ESLint (partially), see [Rules automation](https://github.com/UserBug/codeGuide/tree/v3/docs/standardsAutomation/rulesAutomation.md)

Related: [Code Guide - React - Keep Web and Native interfaces identical](https://github.com/UserBug/codeGuide/tree/v3/docs/react/keepWebAndNativeInterfacesIdentical.md)

---

[Back to Code Guide - React Component testing](https://github.com/UserBug/codeGuide/tree/v3/docs/reactComponentTesting)

[Back to Code Guide - Readme](https://github.com/UserBug/codeGuide/tree/v3)

---
Copyright © 2017 - 2027 Stas Kochenkov
