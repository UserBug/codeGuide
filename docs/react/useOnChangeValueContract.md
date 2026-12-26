## React - Use onChange/value contract

Interfaces should be standardized, use properties “onChange” and “value” for the controlled components.  
Using standard names for the properties of the controlled components helps to better understand their purpose,  
eliminates duplicates and zoo of property names.  
For components working with complex entities,
it is better to specify the form of this entity and return it all in the method “onChange”.

* Data schema of the “value” must be the same as the data schema returned from “onChange” handler.
* You should put to “value” only data which is the result of User actions or can be changed by the User.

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
  productType: string; // User cant change productType
  value: EditableProduct;
  onChange: (value: EditableProduct) => void;
};
```

---

[Back to Code Guide - React](https://github.com/UserBug/codeGuide/tree/v3/docs/react)

[Back to Code Guide - Readme](https://github.com/UserBug/codeGuide/tree/v3)

---
Copyright © 2017 Stanislav Kochenkov
