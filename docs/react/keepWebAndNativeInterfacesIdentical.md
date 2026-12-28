## React - Keep Web and Native interfaces identical

If one product has a Web and a Native (mobile) application, the same component is often written twice.  
Different names, props and folders make it impossible to reuse the code and create technical debt.  
The internal markup of such components is different, but everything outside must be the same.

**The main rule:** if we replace the import of a Web component with a Native component,  
the parent component should not notice the difference.

Both components must have the same:

* Component name.
* File name and folder structure.
* Props: names and types.
* Arguments and results of functions and hooks.
* Test ID of key elements (`data-testid` for Web, `testID` for Native).

How to work on such a feature:

1. Web and Native engineers discuss the solution before writing the code.
2. Both platforms follow the same technical design.
3. Common types and business logic are stored in one place and used by both platforms.

[React Native - Platform-specific code](https://reactnative.dev/docs/platform-specific-code)

##### ❌ BAD

```
web
    LoginForm.tsx          // props: value, onChange, onSubmit
native
    SignInScreenForm.tsx   // props: text, onTextUpdate, onPress
```

##### ✔ GOOD

```
simpleForm
    types.ts
    SimpleForm.web.tsx
    SimpleForm.native.tsx
```

```typescript
// types.ts
export type SimpleFormProps = {
  value: string;
  onChange: (value: string) => void;
  onSubmit: () => void;
};
```

```tsx
// SimpleForm.web.tsx
const SimpleForm = ({ value, onChange, onSubmit }: SimpleFormProps) => {
  const handleInputChange = useCallback((event: React.ChangeEvent<HTMLInputElement>) => {
    onChange(event.target.value);
  }, [onChange]);

  return (
    <div data-testid="SimpleForm">
      <input data-testid="SimpleFormInput" value={value} onChange={handleInputChange} />
      <button data-testid="SimpleFormSubmit" onClick={onSubmit}>{translate('SUBMIT')}</button>
    </div>
  );
};

export default SimpleForm;
```

```tsx
// SimpleForm.native.tsx
const SimpleForm = ({ value, onChange, onSubmit }: SimpleFormProps) => (
  <View testID="SimpleForm">
    <TextInput testID="SimpleFormInput" value={value} onChangeText={onChange} />
    <Pressable testID="SimpleFormSubmit" onPress={onSubmit}>
      <Text>{translate('SUBMIT')}</Text>
    </Pressable>
  </View>
);

export default SimpleForm;
```

**Automation:** code review. Common types from `types.ts` are checked by TypeScript.

Related: [Code Guide - React - Use onChange/value contract](https://github.com/UserBug/codeGuide/tree/v3/docs/react/useOnChangeValueContract.md)

---

[Back to Code Guide - React](https://github.com/UserBug/codeGuide/tree/v3/docs/react)

[Back to Code Guide - Readme](https://github.com/UserBug/codeGuide/tree/v3)

---
Copyright © 2017 - 2027 Stas Kochenkov
