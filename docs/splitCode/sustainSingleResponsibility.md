## Split Code - Sustain Single Responsibility

Single Responsibility is one of key programing principals included to [SOLID](https://en.wikipedia.org/wiki/SOLID)  
this approach helps get rid of one of the worst and most common [God object](https://en.wikipedia.org/wiki/God_object)
patterns.  
By creating and dedicating one simple and clear task to each function, you simultaneously:

* Make it easier to understand
* Make it reusable in the future
* Facilitate refactoring and collaboration

Signs that a function violates the single responsibility principle:

* Contains a direct call to more than 1 third party library or API
* Contains instructions for performing more than 2 operations
* You find it hard to come up with a name quickly or the name contains abstract words
* The name needs the word "and", for example `validateAndSaveUser`

You will definitely not be able to achieve a perfect separation of concerns  
due to development time constraints and the frequency of business requirement changes.  
However, if 80% of your functions are pure, this is the ideal result,  
which will greatly facilitate and speed up development.

The numbers in this rule (2 operations, 80% of functions) are recommendations of this guide,  
and not a part of the original principle. Adapt them to your project.

[Single-responsibility principle](https://en.wikipedia.org/wiki/Single-responsibility_principle)  
[Robert C. Martin - The Single Responsibility Principle](https://blog.cleancoder.com/uncle-bob/2014/05/08/SingleReponsibilityPrinciple.html)  
[Martin Fowler - Extract Function](https://refactoring.com/catalog/extractFunction.html)

Related: [Code Guide - Software engineering principles - Single Responsibility Principle](https://github.com/UserBug/codeGuide/tree/v3/docs/principles/softwareEngineeringPrinciples.md#single-responsibility-principle)

##### ❌ BAD

```javascript
const getPage = async (pageId) => {
    console.log('Start read'); // Logging operation

    const pageContent = (
        await fsPromises.readFile( // Direct usage of third party API
            `pagesDir/${pageId}.html`, // Create path operation
            {encoding: 'utf8'} // Store configuration for third party
        )
    );

    console.log('End read'); // Logging operation

    return pageContent;
};
```

##### ✔ GOOD

```javascript
// appLogger.js - Contain logic only about "How to log"
const appLogger = pino({ /* settings */ });

export default appLogger;
```

```javascript
// fileService.js - Contain logic only about "How to work with files"
const DEFAULT_FILE_PARAMS = {encoding: 'utf8'};

export const createFilePath = ({directory, fileName}) => (
    `${directory}/${fileName}`
);

export const readFile = (filePath) => (
    fsPromises.readFile(filePath, DEFAULT_FILE_PARAMS)
);
```

```javascript
// pageService.js - Contain logic only about "How to work with Pages"
const PAGES_DIRECTORY = 'pagesDir';
const PAGES_FILE_FORMAT = 'html';

const createPageFilePath = (pageId) => (
    createFilePath({
        directory: PAGES_DIRECTORY,
        fileName: `${pageId}.${PAGES_FILE_FORMAT}`,
    })
);

export const readPageContent = (pageId) => (
    readFile(createPageFilePath(pageId))
);
```

```javascript
// getPage.js - Contain business workflow sequence,
// without implementation details of each step
const getPage = async (pageId) => {
    appLogger.info('Start read');
    const pageContent = await readPageContent(pageId);
    appLogger.info('End read');
    return pageContent;
};
```

**Automation:** code review and instructions for code agents (`AGENTS.md`)

---

[Back to Code Guide - Split Code](https://github.com/UserBug/codeGuide/tree/v3/docs/splitCode)

[Back to Code Guide - Readme](https://github.com/UserBug/codeGuide/tree/v3)

---
Copyright © 2017 Stanislav Kochenkov
