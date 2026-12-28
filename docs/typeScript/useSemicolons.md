## TypeScript - Use Semicolons

When TypeScript encounters a line break without a semicolon,  
it uses a set of rules called Automatic Semicolon Insertion  
to determine whether it should regard that line break as the end of a statement,  
and (as the name implies) place a semicolon into your code before the line break if it thinks so.  
ASI contains a few eccentric behaviors, though,  
and your code will break if TypeScript misinterprets your line break.  
These rules will become more complicated as new features become a part of TypeScript.  
Explicitly terminating your statements and  
configuring your linter to catch missing semicolons will help prevent you from encountering issues.

[Airbnb - JS Styleguide - Semicolons required](https://github.com/airbnb/javascript#semicolons--required)  
[Google - TS Styleguide - Automatic semicolon insertion](https://google.github.io/styleguide/tsguide.html#automatic-semicolon-insertion)  

##### ❌ BAD

```typescript
type Jedi = {father?: string}

// Raises exception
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
Copyright © 2017 Stanislav Kochenkov 
