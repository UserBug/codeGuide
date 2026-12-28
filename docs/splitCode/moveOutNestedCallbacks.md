## Split Code - Move Out Nested callbacks

A program of any complexity will most likely need to manage several asynchronous operations at various levels of
concurrency.  
A common pitfall that is easy to fall into is nesting callbacks, which makes:

* Difficult to read code
* It is difficult to understand from which level data is taken through closures.

Therefore, it is recommended to allow only 1 level of nesting.
Deeper nesting can be fixed by:

* `async` functions with `await` instead of chains of `then`,
* [Dependency injection](https://en.wikipedia.org/wiki/Dependency_injection) through
  [Higher-order function](https://en.wikipedia.org/wiki/Higher-order_function#JavaScript).

##### ❌ BAD

```typescript
const addHandlers = (elements: HTMLElement[]) => {
    // Root level
    elements.forEach((element) => {
        // Nested callback - 1 level
        const pageId = element.getAttribute('pageId') ?? '';
        element.addEventListener('click', () => {
            // Nested callback - 2 level
            getPageText(pageId).then((text) => {
                // Nested callback - 3 level
                renderPageText({pageId, text});
            }).catch((pageError) => {
                // Nested callback - 3 level
                appLogger.error(`Page ${pageId} is not loaded`, pageError);
            });
        });
    });
};
```

##### ✔ GOOD

```typescript
const showPage = async (pageId: string) => {
    // Root level
    const text = await getPageText(pageId);
    renderPageText({pageId, text});
};

const createShowPageHandler = (pageId: string) => () => {
    // Function created by a Higher-order function
    showPage(pageId).catch((pageError) => {
        // Nested callback - 1 level
        appLogger.error(new Error(`Page ${pageId} is not loaded`, {cause: pageError}));
    });
};

const addHandlers = (elements: HTMLElement[]) => {
    // Root level
    elements.forEach((element) => {
        // Nested callback - 1 level
        const pageId = element.getAttribute('pageId') ?? '';
        element.addEventListener('click', createShowPageHandler(pageId));
    });
};
```

**Automation:** ESLint. The limit is 2, because wrappers like `useCallback`, `useEffect` or `describe`  
already use one level.  
In tests the limit is 3, because `describe` and `it` use two levels.

```javascript
"max-nested-callbacks": ["error", { max: 2 }],
"unicorn/consistent-function-scoping": "error",
```

[eslint - max-nested-callbacks](https://eslint.org/docs/latest/rules/max-nested-callbacks)  
[eslint-plugin-unicorn - consistent-function-scoping](https://github.com/sindresorhus/eslint-plugin-unicorn/blob/main/docs/rules/consistent-function-scoping.md)

Related: [Code Guide - TypeScript - Prefer Promise](https://github.com/UserBug/codeGuide/tree/v3/docs/typeScript/preferPromise.md)

---

[Back to Code Guide - Split Code](https://github.com/UserBug/codeGuide/tree/v3/docs/splitCode)

[Back to Code Guide - Readme](https://github.com/UserBug/codeGuide/tree/v3)

---
Copyright © 2017 Stanislav Kochenkov
