## Split Code

This document was created to define clear criteria and ways to refactor code.  
Although the principles described are universal in themselves,  
the absolute meanings described in them may be adapted  
depending on the context of the project and development.

Also remember that due to development time constraints and constantly changing business requirements,  
you will not be able to achieve a perfect result.  
But keeping 80% of your code clean is more than great and will allow you to save in a project:

* [Maintainability](https://en.wikipedia.org/wiki/Maintainability)
* [Scalability](https://en.wikipedia.org/wiki/Scalability)
* [Extensibility](https://en.wikipedia.org/wiki/Extensibility)
* [Observability](https://en.wikipedia.org/wiki/Observability)

### Cognitive Complexity

An objective metric for identifying refactoring sites can be "Cognitive Complexity".
Its high scores clearly indicate files that need improvement.
All approaches described here are aimed at reducing the overall complexity in each file.  
[G. Ann Campbell - SonarSource - Cognitive Complexity](https://www.sonarsource.com/docs/CognitiveComplexity.pdf)  
[eslint-plugin-sonarjs - cognitive-complexity](https://github.com/SonarSource/SonarJS/blob/master/packages/analysis/src/jsts/rules/README.md)  
[JetBrains - plugin - Code Complexity](https://plugins.jetbrains.com/plugin/21667-code-complexity)

---

### Move Out Nested callbacks

[Move Out Nested callbacks - read more](https://github.com/UserBug/codeGuide/tree/v3/docs/splitCode/moveOutNestedCallbacks.md)  
It is recommended to allow only 1 level of nesting.
Deeper nesting can be fixed by
[Dependency injection](https://en.wikipedia.org/wiki/Dependency_injection) through
[Higher-order function](https://en.wikipedia.org/wiki/Higher-order_function#JavaScript).

---

### Reduce Heavy nesting

[Reduce Heavy nesting - read more](https://github.com/UserBug/codeGuide/tree/v3/docs/splitCode/reduceHeavyNesting.md)  
It is recommended to allow only 3 levels of nesting,  
move the logic into separate new functions and methods, and check wrong conditions at the beginning of the function.

---

### Remove Duplicates

[Remove Duplicates - read more](https://github.com/UserBug/codeGuide/tree/v3/docs/splitCode/removeDuplicates.md)  
It is recommended to immediately move duplicated blocks into separate functions.  
And strive to reduce the metric indicating the number of duplicates.  
The same business rule should be described only in one place.

---

### Shorten Files

[Shorten Files - read more](https://github.com/UserBug/codeGuide/tree/v3/docs/splitCode/shortenFiles.md)  
The number of lines of code can serve as a trigger for the need to split a file.  
It is recommended to shorten files to a maximum length of 400 lines.  
To do this, you can turn larger files into folders,  
moving all independent functions into new small files.

---

### Slice Long Functions

[Slice Long Functions - read more](https://github.com/UserBug/codeGuide/tree/v3/docs/splitCode/sliceLongFunctions.md)  
It can be difficult to understand the long chain of sequential instructions.
It is recommended to separate sequential instructions into logical blocks  
and bring them into separate functions with a maximum length of 100 lines.

---

### Use One "third party API" per file

[Use One "third party API" per file - read more](https://github.com/UserBug/codeGuide/tree/v3/docs/splitCode/useOneThirdPartyApiPerFile.md)  
Transferring the direct use of third-party libraries and APIs into separate modules (Adapters)  
helps to isolate the business logic from the implementation details of the tools.

---

### Sustain Single Responsibility

[Sustain Single Responsibility - read more](https://github.com/UserBug/codeGuide/tree/v3/docs/splitCode/sustainSingleResponsibility.md)  
By creating and dedicating one simple and clear task to each function, you simultaneously:

* Make it easier to understand
* Make it reusable in the future
* Facilitate refactoring and collaboration

---

##### ❌ BAD

```typescript
const compareTwoPages = async ({pageOneId, pageTwoId}: {pageOneId: string; pageTwoId: string}) => {
    console.log(`Start read pages: ${pageOneId}; ${pageTwoId}`);

    const fileOnePromise = fsPromises.readFile(
        `pagesDir/${pageOneId}.html`,
        {encoding: 'utf8'}
    ).then((fileContent) => {
        console.log(`File read: pagesDir/${pageOneId}.html`);
        return fileContent;
    }).catch((error) => {
        console.error(`Cant read file: pagesDir/${pageOneId}.html`, error)
        throw new Error(`Cant read page: ${pageOneId}`);
    });

    const fileTwoPromise = fsPromises.readFile(
        `pagesDir/${pageTwoId}.html`,
        {encoding: 'utf8'}
    ).then((fileContent) => {
        console.log(`File read: pagesDir/${pageTwoId}.html`);
        return fileContent;
    }).catch((error) => {
        console.error(`Cant read file: pagesDir/${pageTwoId}.html`, error)
        throw new Error(`Cant read page: ${pageTwoId}`);
    });

    return (await fileOnePromise) === (await fileTwoPromise);
};

```

##### ✔ GOOD

```typescript
// appLogger.ts - adapter for logging
const pinoLogger = pino({ /* settings */ });

const appLogger = {
    log: (message: string) => pinoLogger.info(message),
    error: (loggedError: unknown) => pinoLogger.error(loggedError),
};

export default appLogger;
```

```typescript
// checkAreAllEqual.ts - array helper
const checkAreAllEqual = (elements: unknown[]) => (
    elements.every((element) => element === elements[0])
);

export default checkAreAllEqual;
```

```typescript
// fileService.ts
const DEFAULT_FILE_PARAMS = {encoding: 'utf8'} as const;

export const createFilePath = ({directory, fileName}: {directory: string; fileName: string}) => (
    `${directory}/${fileName}`
);

export const readFileContent = (filePath: string) => (
    fsPromises.readFile(filePath, DEFAULT_FILE_PARAMS)
);
```

```typescript
// readPageContent.ts
const PAGES_DIRECTORY = 'pagesDir';
const PAGES_FILE_FORMAT = 'html';

const createPageFilePath = (pageId: string) => (
    createFilePath({
        directory: PAGES_DIRECTORY,
        fileName: `${pageId}.${PAGES_FILE_FORMAT}`,
    })
);

const readPageContent = async (pageId: string) => {
    const filePath = createPageFilePath(pageId);

    try {
        const pageContent = await readFileContent(filePath);
        appLogger.log(`File read: ${filePath}`);
        return pageContent;
    } catch (readError) {
        const pageError = new Error(`Cant read page: ${pageId}`, {cause: readError});
        appLogger.error(pageError);
        throw pageError;
    }
};

export default readPageContent;
```

```typescript
// compareTwoPages.ts
const compareTwoPages = async ({pageOneId, pageTwoId}: {pageOneId: string; pageTwoId: string}) => {
    const pageIds = [pageOneId, pageTwoId];

    appLogger.log(`Start read pages: ${pageIds.join('; ')}`);

    const pages = await Promise.all(pageIds.map((pageId) => readPageContent(pageId)));

    return checkAreAllEqual(pages);
};

export default compareTwoPages;
```

---

[Back to Code Guide - Readme](https://github.com/UserBug/codeGuide/tree/v3)

---
Copyright © 2017 Stanislav Kochenkov 
