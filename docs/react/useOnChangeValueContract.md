## React - Use onChange/value contract

Interfaces should be standardized: use the “onChange” and “value” properties for controlled components.  
Standard property names help to better understand the purpose of these properties  
and prevent a situation where the same property has many different names.  
For components that work with complex entities,
it is better to describe the shape of the entity and return the whole entity in “onChange”.

* The data schema of “value” must be the same as the data schema that “onChange” returns.
* Put into “value” only data that is the result of user actions or can be changed by the user.

Related:  
[Code Guide - React - Components must have typed props](https://github.com/UserBug/codeGuide/tree/v3/docs/react/componentsMustHaveTypedProps.md)  
[Code Guide - React - Keep Web and Native interfaces identical](https://github.com/UserBug/codeGuide/tree/v3/docs/react/keepWebAndNativeInterfacesIdentical.md)

##### ❌ BAD

```typescript
type DatePickerProps = {
  date: string;
  onDateChange: (date: string) => void;
};

type ProductEditorProps = {
  productType: string;
  price: number;
  name: string;
  onPriceChange: (price: number) => void;
  onNameChange: (name: string) => void;
};
```

##### ✔ GOOD

```typescript
type DatePickerProps = {
  value: string;
  onChange: (value: string) => void;
};

type EditableProduct = {
  price: number; // User can change price
  name: string; // User can change name
};

type ProductEditorProps = {
  productType: string; // User cannot change productType
  value: EditableProduct;
  onChange: (value: EditableProduct) => void;
};
```

---

[Back to Code Guide - React](https://github.com/UserBug/codeGuide/tree/v3/docs/react)

[Back to Code Guide - Readme](https://github.com/UserBug/codeGuide/tree/v3)

---
Copyright © 2017 - 2027 Stas Kochenkov
