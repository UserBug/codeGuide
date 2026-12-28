## TypeScript - No errors, warnings, logs in console

Developer console is a very powerful and helpful tool.  
It gives information to the engineer about the health of the application.  
Any message in there requires attention, and usually some action.  
Errors and warnings are signals about existing bugs in the code.  
Any ticket cannot be closed if there exist those messages in the console.  
Showing some debug data in the console it is helpful,  
but all this logs should be removed before code review and merge.  
They make it difficult for other engineers to debug the code and can show private data.

If the application really has to save some information, use one common **application logger** instead of the console.  
It is an adapter: one module which knows where and how messages are saved.  
It allows you to change the logging tool, turn off messages in production and hide private data in one place.

The adapter also hides differences between tools. For example, Pino expects an error as the first argument,  
and ignores it if it is passed after the message.

[npm - pino](https://www.npmjs.com/package/pino) (example of a logger for Node.js)

Related:  
[Code Guide - Split Code - Sustain Single Responsibility](https://github.com/UserBug/codeGuide/tree/v3/docs/splitCode/sustainSingleResponsibility.md)  
[Code Guide - Split Code - Use One "third party API" per file](https://github.com/UserBug/codeGuide/tree/v3/docs/splitCode/useOneThirdPartyApiPerFile.md)

##### ❌ BAD

```typescript
console.log('Order is saved', order);
console.error('Order is not saved', saveOrderError);
```

##### ✔ GOOD

```typescript
import appLogger from './appLogger';

appLogger.log(`Order is saved: ${order.id}`);
appLogger.error(new Error('Order is not saved', { cause: saveOrderError }));
```

**Automation:** ESLint

```javascript
"no-console": "error",
```

[eslint - no-console](https://eslint.org/docs/latest/rules/no-console)

---

[Back to Code Guide - TypeScript](https://github.com/UserBug/codeGuide/tree/v3/docs/typeScript)

[Back to Code Guide - Readme](https://github.com/UserBug/codeGuide/tree/v3)

---
Copyright © 2017 Stanislav Kochenkov
