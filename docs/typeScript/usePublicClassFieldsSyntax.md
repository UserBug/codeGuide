## TypeScript - Use public class fields syntax

Use the constructor only when necessary,  
otherwise define public properties and methods in the class body.

Benefits:

* Less code
* Methods are automatically bound to `this`

[react.dev - Component constructor](https://react.dev/reference/react/Component#constructor)  
[MDN - Public class fields](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Classes/Public_class_fields)

##### ❌ BAD

```typescript
class Basket {
    count: number;

    constructor() {
        this.count = 0;
        this.handleAdd = this.handleAdd.bind(this);
    }

    handleAdd({add}: {add: number}) {
        this.count += add;
    }
}
```

##### ✔ GOOD

```typescript
class Basket {
    count = 0;

    handleAdd = ({add}: {add: number}) => {
        this.count += add;
    };
}
```

---

[Back to Code Guide - TypeScript](https://github.com/UserBug/codeGuide/tree/v3/docs/typeScript)

[Back to Code Guide - Readme](https://github.com/UserBug/codeGuide/tree/v3)

---
Copyright © 2017 - 2027 Stas Kochenkov 
