## JavaScript - Event handler should not return a promise

Event-driven the approach implies the presence of an event  
and queue asynchronous event processing using handlers.  
Each event can create new ones,  
but the queue does not wait for a specific response from the handler.  
This means that the return value from the handler must always be void.

At the same time, it is considered a good approach to handle exceptions for each promise.  
The asynchronous handler will return a promise that no one is willing to handle or catch errors.
Therefore, the handler must remain a synchronous function ``` () => void ```.  
Any asynchronous code must be able to catch errors inside the handler.

This applies to all handlers: components, DOM elements, timers and event emitters.

[MDN Web Docs - handleEvent](https://developer.mozilla.org/en-US/docs/Web/API/EventListener/handleEvent)  
[MDN Web Docs - EventListener](https://developer.mozilla.org/en-US/docs/Web/API/EventListener)  
[Wikipedia - Event driven_programming](https://en.wikipedia.org/wiki/Event-driven_programming)  
[Wikipedia - Event driven_architecture](https://en.wikipedia.org/wiki/Event-driven_architecture)

Related: [Code Guide - Async - Handle all promises](https://github.com/UserBug/codeGuide/tree/v3/docs/async/handleAllPromises.md)

##### ❌ BAD

```tsx
const SaveButton = ({ userId }: SaveButtonProps) => {
  const handleClick = useCallback(async () => {
    await logClick({ userId });
    await sendMessageToServer({ userId });
  }, [userId]);

  return <button onClick={handleClick}>Save</button>;
};
```

##### ❌ BAD

```typescript
setTimeout(() => callToTheServer(), 1000);

emitter.on('message', async (message) => {
  await sendMessageToServer(message);
});
```

##### ✔ GOOD

```tsx
const SaveButton = ({ userId }: SaveButtonProps) => {
  const handleClick = useCallback(() => {
    logClick({ userId })
      .then(() => sendMessageToServer({ userId }))
      .catch(appLogger.error);
  }, [userId]);

  return <button data-testid="SaveButton" onClick={handleClick}>Save</button>;
};
```

##### ✔ GOOD

```typescript
setTimeout(() => {
  callToTheServer().catch(appLogger.error);
}, 1000);

const saveMessage = async (message: Message) => {
  await logMessage(message);
  await sendMessageToServer(message);
};

emitter.on('message', (message) => {
  saveMessage(message).catch(appLogger.error);
});
```

**Automation:** ESLint

```javascript
"@typescript-eslint/no-misused-promises": ["error", {
  checksVoidReturn: {
    arguments: true,
    attributes: true,
    properties: true,
    returns: true,
    variables: true,
  },
}],
```

[typescript-eslint - no-misused-promises](https://typescript-eslint.io/rules/no-misused-promises/)

---

[Back to Code Guide - JavaScript](https://github.com/UserBug/codeGuide/tree/v3/docs/javaScript)

[Back to Code Guide - Readme](https://github.com/UserBug/codeGuide/tree/v3)

---
Copyright © 2017 Stanislav Kochenkov
