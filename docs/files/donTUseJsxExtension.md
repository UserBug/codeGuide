## Files - Don't use JSX extension

For example, we have 2 files in the "lib" folder: "MyClass.jsx" and "MyClass.js".  
After compilation both of these files become "MyClass.js", which can lead to errors when using this file in the code.  
It is just one of many examples...  
**Summary**: JSX is not required anymore.

[Facebook issue](https://github.com/facebook/create-react-app/issues/87)

##### Exception for TypeScript

TypeScript requires the `.tsx` extension for files with JSX markup.  
Use `.tsx` only for files which contain JSX, and `.ts` for all other files.  
Do not create two files with the same name and different extensions in one folder.

---

[Back to Code Guide - Files](https://github.com/UserBug/codeGuide/tree/v3/docs/files)

[Back to Code Guide - Readme](https://github.com/UserBug/codeGuide/tree/v3)

---
Copyright © 2017 Stanislav Kochenkov
