## JavaScript - Use public class fields syntax

Use the constructor only when necessary,  
otherwise define public properties and methods in the class body.

* Reduce amount of code
* Autobinding

[react.dev - Component constructor](https://react.dev/reference/react/Component#constructor)  
[MDN - Public class fields](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Classes/Public_class_fields)

##### ❌ BAD

```javascript
class Basket {
    constructor() {
        this.count = 0;
        this.handleAdd = this.handleAdd.bind(this);
    }

    handleAdd({add}) {
        this.count += add;
    }
}
```

##### ✔ GOOD

```javascript
class Basket {
    count = 0;

    handleAdd = ({add}) => {
        this.count += add;
    };
}
```

---

[Back to Code Guide - JavaScript](https://github.com/UserBug/codeGuide/tree/v3/docs/javaScript)

[Back to Code Guide - Readme](https://github.com/UserBug/codeGuide/tree/v3)

---
Copyright © 2017 Stanislav Kochenkov 
