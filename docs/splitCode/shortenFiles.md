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

**Exception:** test files (`*.test.ts`, `*.test.tsx`) do not have this limit.  
Good tests check many cases, and artificial splitting makes them harder to maintain.

ESLint uses a limit of 300 lines by default, and notes that recommendations usually range from 100 to 500 lines:  
[eslint - max-lines](https://eslint.org/docs/latest/rules/max-lines)

##### ❌ BAD

```typescript
// File: processPost.ts
const fetchPost = (postId: string) => { /* ... */ };
const savePost = (post: Post) => { /* ... */ };
const formatPost = (post: Post) => { /* ... */ };

const processPost = async (postId: string) => {
    const post = await fetchPost(postId);
    await savePost(post);
    return formatPost(post);
};

// More than 400 lines
export default processPost;
```

##### ✔ GOOD

```typescript
// File: processPost/processPost.ts
import fetchPost from './fetchPost';
import formatPost from './formatPost';
import savePost from './savePost';

const processPost = async (postId: string) => {
    const post = await fetchPost(postId);
    await savePost(post);
    return formatPost(post);
};

export default processPost;
```

##### ❌ BAD

```typescript
// File: utils.ts
export const cloneDeep = (source: object) => { /* ... */ };
export const formatToCamelCase = (text: string) => { /* ... */ };
export const capitalizeText = (text: string) => { /* ... */ };
// More than 400 lines
```

##### ✔ GOOD

```
utils
    cloneDeep.ts
    formatToCamelCase.ts
    capitalizeText.ts
```

```typescript
// Import directly from the source file, without the common utils/index.ts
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
  files: ["**/*.test.{ts,tsx}"],
  rules: { "max-lines": "off" },
},
```

Related:  
[Code Guide - Files - Avoid barrel files](https://github.com/UserBug/codeGuide/tree/v3/docs/files/avoidBarrelFiles.md)  
[Code Guide - Exceptions - Handle large blocks of legacy code](https://github.com/UserBug/codeGuide/tree/v3/docs/exceptions/README.md#handle-large-blocks-of-legacy-code)

---

[Back to Code Guide - Split Code](https://github.com/UserBug/codeGuide/tree/v3/docs/splitCode)

[Back to Code Guide - Readme](https://github.com/UserBug/codeGuide/tree/v3)

---
Copyright © 2017 Stanislav Kochenkov
