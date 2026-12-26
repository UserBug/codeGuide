## Split Code - Shorten Files

Imagine a project in which all the source code is compiled into one file of 25,000 lines.  
This will make it very difficult:

* Understand the logic
* Administer the dependencies
* Identify exit points
* Independently work as a multi-engineer and do PR reviews

The number of lines of code can serve as a trigger for the need to split a file.  
It is recommended to shorten files to a maximum length of 400 lines.  
You can choose the number that best suits your project, but the number must be hard-defined.

To do this, you can turn larger files into folders,  
moving all independent functions into new small files.

There is no minimum file size limit.
A file with one function on one line of code is fine.

**Exception:** test files (`*.test.ts`, `*.test.tsx`, `*.test.js`) do not have this limit.  
Good tests check many cases, and artificial splitting makes them harder to maintain.

[Eric Raymond's "The Art Of Unix Programming" - Encapsulation and Optimal Module Size:](http://catb.org/esr/writings/taoup/html/ch04s01.html)  
_In nonmathematical terms, Hatton's empirical results imply a sweet spot between 200 and 400 logical lines of code  
that minimizes probable defect density, all other factors (such as programmer skill) being equal.  
This size is independent of the language being used — an observation which strongly reinforces the advice  
given elsewhere in this book to program with the most powerful languages and tools you can.  
Beware of taking these numbers too literally however.  
Methods for counting lines of code vary considerably according to what the analyst considers a logical line,  
and other biases (such as whether comments are stripped).  
Hatton himself suggests as a rule of thumb a 2x conversion between logical and physical lines,  
suggesting an optimal range of 400–800 physical lines._

[Rule of 30 – When is a Method, Class or Subsystem Too Big](https://levelup.gitconnected.com/javascript-code-styling-best-practices-maximum-depth-and-lines-e89bd591186c)

##### ❌ BAD

```javascript
// File: processPost.js
const fetchPost = (postId) => { /* ... */ };
const savePost = (post) => { /* ... */ };
const formatPost = (post) => { /* ... */ };

const processPost = async (postId) => {
    const post = await fetchPost(postId);
    await savePost(post);
    return formatPost(post);
};

// More than 400 lines
export default processPost;
```

##### ✔ GOOD

```javascript
// File: processPost/processPost.js
import fetchPost from './fetchPost';
import formatPost from './formatPost';
import savePost from './savePost';

const processPost = async (postId) => {
    const post = await fetchPost(postId);
    await savePost(post);
    return formatPost(post);
};

export default processPost;
```

##### ❌ BAD

```javascript
// File: utils.js
export const cloneDeep = (source) => { /* ... */ };
export const formatToCamelCase = (text) => { /* ... */ };
export const capitalizeText = (text) => { /* ... */ };
// More than 400 lines
```

##### ✔ GOOD

```
utils
    cloneDeep.js
    formatToCamelCase.js
    capitalizeText.js
```

```javascript
// Import directly from the source file, without the common utils/index.js
import capitalizeText from './utils/capitalizeText';
```

**Automation:** ESLint

```javascript
{
  rules: {
    "max-lines": ["error", { max: 400, skipBlankLines: true, skipComments: true }],
  },
},
{
  files: ["**/*.test.{js,ts,tsx}"],
  rules: { "max-lines": "off" },
},
```

[eslint - max-lines](https://eslint.org/docs/latest/rules/max-lines)

Related:  
[Code Guide - Files - Avoid barrel files](https://github.com/UserBug/codeGuide/tree/v3/docs/files/avoidBarrelFiles.md)  
[Code Guide - Exceptions - Handle large blocks of legacy code](https://github.com/UserBug/codeGuide/tree/v3/docs/exceptions/README.md#handle-large-blocks-of-legacy-code)

---

[Back to Code Guide - Split Code](https://github.com/UserBug/codeGuide/tree/v3/docs/splitCode)

[Back to Code Guide - Readme](https://github.com/UserBug/codeGuide/tree/v3)

---
Copyright © 2017 Stanislav Kochenkov
