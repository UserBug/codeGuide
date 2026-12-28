## Files - Separate entities by files

If your logic requires more than 400 lines of code, it's time to think about splitting it into a couple of files.
For example: move all constants to the file "constants.ts", move large functions to separate files, move validations.

Benefits:

* The less code there is, the easier it is to understand.
* Files with clear names make it easy to navigate the project.
* Splitting code into small entities makes it easier to write unit tests.
* Conflicts in small files are easier to resolve during a merge in Git.
* It's easier to split code into modules.

##### ❌ BAD

```tsx
// RegistrationForm.tsx - more than 400 lines with constants, validation and markup
export const MAX_RETRY_ATTEMPTS = 5;

const validateEmail = (email: string) => { /* 20 lines of code */ };
const validatePassword = (password: string) => { /* 30 lines of code */ };

const RegistrationForm = () => { /* more than 300 lines of code */ };

export default RegistrationForm;
```

##### ✔ GOOD

```
registration
    constants.ts
    validateEmail.ts
    validatePassword.ts
    RegistrationForm.tsx
```

```tsx
// RegistrationForm.tsx - only the logic of the form
import { MAX_RETRY_ATTEMPTS } from './constants';
import validateEmail from './validateEmail';
import validatePassword from './validatePassword';

const RegistrationForm = () => { /* about 100 lines of code */ };

export default RegistrationForm;
```

**Automation:** ESLint, the configuration is described in the related rules.

Related:  
[Code Guide - Split Code - Shorten Files](https://github.com/UserBug/codeGuide/tree/v3/docs/splitCode/shortenFiles.md)  
[Code Guide - Split Code - Slice Long Functions](https://github.com/UserBug/codeGuide/tree/v3/docs/splitCode/sliceLongFunctions.md)

---

[Back to Code Guide - Files](https://github.com/UserBug/codeGuide/tree/v3/docs/files)

[Back to Code Guide - Readme](https://github.com/UserBug/codeGuide/tree/v3)

---
Copyright © 2017 - 2027 Stas Kochenkov
