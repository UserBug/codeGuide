## Split Code - Sustain Single Responsibility

Single Responsibility is one of the key programming principles included in [SOLID](https://en.wikipedia.org/wiki/SOLID).  
This approach helps to avoid one of the worst and most common bad patterns:
the [God object](https://en.wikipedia.org/wiki/God_object).  
When you give each function one simple and clear task, you also:

* Make it easier to understand
* Make it reusable in the future
* Simplify refactoring and collaboration

Signs that a function violates the single responsibility principle:

* It contains direct calls to more than 1 third-party library or API.
* It contains instructions for more than 2 operations.
* You find it hard to come up with a name quickly, or the name contains abstract words.
* The name needs the word "and", for example, `validateAndSaveUser`.

You will definitely not be able to achieve a perfect separation of concerns  
due to development time constraints and the frequency of business requirement changes.  
However, if 80% of your functions are pure, this is the ideal result,  
which will greatly facilitate and speed up development.

The numbers in this rule (2 operations, 80% of functions) are recommendations of this guide,  
not a part of the original principle. Adapt them to your project.

[Single-responsibility principle](https://en.wikipedia.org/wiki/Single-responsibility_principle)  
[Robert C. Martin - The Single Responsibility Principle](https://blog.cleancoder.com/uncle-bob/2014/05/08/SingleReponsibilityPrinciple.html)  
[Martin Fowler - Extract Function](https://refactoring.com/catalog/extractFunction.html)

Related: [Code Guide - Software engineering principles - Single Responsibility Principle](https://github.com/UserBug/codeGuide/tree/v3/docs/principles/softwareEngineeringPrinciples.md#single-responsibility-principle)

##### ❌ BAD

```typescript
const getPage = async (pageId: string) => {
    console.log('Start reading'); // Logging operation

    const pageContent = (
        await fsPromises.readFile( // Direct usage of a third-party API
            `pagesDir/${pageId}.html`, // Operation that creates a path
            {encoding: 'utf8'} // Configuration of a third-party API
        )
    );

    console.log('Finish reading'); // Logging operation

    return pageContent;
};
```

##### ✔ GOOD

```typescript
// appLogger.ts - Contains only logic about "How to log"
const appLogger = pino({ /* settings */ });

export default appLogger;
```

```typescript
// fileService.ts - Contains only logic about "How to work with files"
const DEFAULT_FILE_PARAMS = {encoding: 'utf8'} as const;

export const createFilePath = ({directory, fileName}: {directory: string; fileName: string}) => (
    `${directory}/${fileName}`
);

export const readFile = (filePath: string) => (
    fsPromises.readFile(filePath, DEFAULT_FILE_PARAMS)
);
```

```typescript
// readPageContent.ts - Contains only logic about "How to work with pages"
const PAGES_DIRECTORY = 'pagesDir';
const PAGES_FILE_FORMAT = 'html';

const createPageFilePath = (pageId: string) => (
    createFilePath({
        directory: PAGES_DIRECTORY,
        fileName: `${pageId}.${PAGES_FILE_FORMAT}`,
    })
);

const readPageContent = (pageId: string) => (
    readFile(createPageFilePath(pageId))
);

export default readPageContent;
```

```typescript
// getPage.ts - Contains the steps of the business workflow,
// without the implementation details of each step
const getPage = async (pageId: string) => {
    appLogger.info('Start reading');
    const pageContent = await readPageContent(pageId);
    appLogger.info('Finish reading');
    return pageContent;
};

export default getPage;
```

**Automation:** code review and instructions for code agents (`AGENTS.md`)

---

[Back to Code Guide - Split Code](https://github.com/UserBug/codeGuide/tree/v3/docs/splitCode)

[Back to Code Guide - Readme](https://github.com/UserBug/codeGuide/tree/v3)

---
Copyright © 2017 - 2027 Stas Kochenkov
