## Split Code - Use One "third party API" per file

This rule is a strong simplification of one of the principles of Hexagonal architecture.  
Transferring the direct use of third-party libraries and APIs into separate modules (Adapters)  
helps to isolate the business logic from the implementation details of the tools.  
This allows you to do most of the changes and even the replacement of the tool independently  
and without touching the business logic.  
In unit tests, an adapter can be easily replaced with a simple function.

[Wiki - Hexagonal architecture](https://en.wikipedia.org/wiki/Hexagonal_architecture_(software))  
[Hexagonal architecture by example](https://blog.allegro.tech/2020/05/hexagonal-architecture-by-example.html)

Related: [Code Guide - Software engineering principles - Dependency Inversion Principle](https://github.com/UserBug/codeGuide/tree/v3/docs/principles/softwareEngineeringPrinciples.md#dependency-inversion-principle)

##### ❌ BAD

```typescript
const getPage = async (pageId: string) => {
    console.log('Start read'); // Call of logging API

    const pageContent = (
        await fsPromises.readFile( // Call of files API
            `pagesDir/${pageId}.html`,
            {encoding: 'utf8'}
        )
    );

    console.log('End read'); // Call of logging API

    return pageContent;
};
```

##### ✔ GOOD

```typescript
// appLogger.ts - Adapter for Logging
const appLogger = pino({ /* settings */ });

export default appLogger;
```

```typescript
// readPageFile.ts - Adapter for Files operations
const readPageFile = (pageId: string) => (
    fsPromises.readFile(
        `pagesDir/${pageId}.html`,
        {encoding: 'utf8'}
    )
);

export default readPageFile;
```

```typescript
// getPage.ts
const getPage = async (pageId: string) => {
    appLogger.info('Start read');
    const pageContent = await readPageFile(pageId);
    appLogger.info('End read');
    return pageContent;
};

export default getPage;
```

---

[Back to Code Guide - Split Code](https://github.com/UserBug/codeGuide/tree/v3/docs/splitCode)

[Back to Code Guide - Readme](https://github.com/UserBug/codeGuide/tree/v3)

---
Copyright © 2017 Stanislav Kochenkov
