## TypeScript - Use Semicolons

When TypeScript encounters a line break without a semicolon,  
it uses a set of rules called Automatic Semicolon Insertion (ASI)  
to decide whether this line break is the end of a statement.  
If it is, a semicolon is added before the line break automatically.  
However, these rules sometimes work in an unexpected way,  
and your code will break if TypeScript understands your line break incorrectly.  
The rules will become more complicated as new features become a part of TypeScript.  
To avoid such problems, always end your statements with a semicolon  
and configure your linter to find missing semicolons.

[Airbnb - JS Styleguide - Semicolons required](https://github.com/airbnb/javascript#semicolons--required)  
[Google - TS Styleguide - Automatic semicolon insertion](https://google.github.io/styleguide/tsguide.html#automatic-semicolon-insertion)  

##### ❌ BAD

```typescript
type Jedi = {father?: string}

// Raises an exception
const luke: Jedi = {}
const leia: Jedi = {}
    [luke, leia].forEach((jedi) => jedi.father = 'vader')

const reaction = "No! That’s impossible!"
(async function meanwhileOnTheFalcon() {
    // handle `leia`, `lando`, `chewie`, `r2`, `c3p0`
    // ...
}())

// Returns `undefined` instead of the value on the next line - always happens when `return` is on a line by itself because of ASI!
function foo() {
    return
    'search your feelings, you know it to be foo'
}
```

##### ✔ GOOD

```typescript
type Jedi = {father: string};

const luke: Jedi = {father: 'vader'};
const leia: Jedi = {father: 'vader'};
[luke, leia].forEach(({father}) => appLogger.log(father));

const REACTION = "No! That’s impossible!";
(async () => {
    // handle `leia`, `lando`, `chewie`, `r2`, `c3p0`
    // ...
})().catch(appLogger.error);

const getFeelings = () => {
    return 'search your feelings, you know it to be foo';
};
```

---

[Back to Code Guide - TypeScript](https://github.com/UserBug/codeGuide/tree/v3/docs/typeScript)

[Back to Code Guide - Readme](https://github.com/UserBug/codeGuide/tree/v3)

---
Copyright © 2017 - 2027 Stas Kochenkov 
