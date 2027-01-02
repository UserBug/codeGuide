## Principles - Software engineering principles

This document describes the main ideas behind the rules of this guide.  
If you understand **why** a rule exists, it is easier to follow it  
and to make the right decision in situations that are not described in the rules.

It will be useful for engineers and technical leaders,  
and also for product owners who want to understand why the quality of code affects the speed of development.  
The principles are the same for user interfaces, servers, serverless functions and common libraries.

**Programming paradigms**

* [Declarative over Imperative Programming](#declarative-over-imperative-programming)
* [Functional Programming over Object-Oriented Programming](#functional-programming-over-object-oriented-programming)
* [Event-Driven Architecture](#event-driven-architecture)

**Design of the code structure**

* [Single Responsibility Principle](#single-responsibility-principle)
* [Interface Segregation Principle](#interface-segregation-principle)
* [Dependency Inversion Principle](#dependency-inversion-principle)
* [Separation of Concerns](#separation-of-concerns)
* [Screaming Architecture](#screaming-architecture)
* [Modular Programming](#modular-programming)

**Everyday decisions**

* [Clean Code](#clean-code)
* [Don't Repeat Yourself](#dont-repeat-yourself)
* [Keep It Simple](#keep-it-simple)

**Testing and performance**

* [Black Box Testing](#black-box-testing)
* [Parallel Execution instead of Waterfall](#parallel-execution-instead-of-waterfall)
* [Referential Equality and Memoization](#referential-equality-and-memoization)

---

## Programming paradigms

### Declarative over Imperative Programming

**Imperative** code describes **how** to do something step by step: start a loop, count the index, change a variable.  
**Declarative** code describes **what** result you want, and the tool decides how to get it.

Examples of the declarative approach:

* SQL describes the required data, but not the way to find it.
* `map`, `filter` and `reduce` replace manual loops.
* React components describe how the page should look for the current state.
* Validation schemas and infrastructure as code describe the final result, but not the steps.

**Why it matters:** in imperative code you have to control each change of the state manually,
and it is a common source of errors.  
Declarative code is shorter, more predictable and easier to test.

```typescript
// Imperative
const activeUserNames = [];
for (let i = 0; i < users.length; i++) {
  if (users[i].isActive) {
    activeUserNames.push(users[i].name);
  }
}

// Declarative
const activeUserNames = users
  .filter(({ isActive }) => isActive)
  .map(({ name }) => name);
```

**Supported by rules:**

* [Split Code - Reduce Heavy nesting](https://github.com/UserBug/codeGuide/tree/v3/docs/splitCode/reduceHeavyNesting.md)
* [Split Code - Slice Long Functions](https://github.com/UserBug/codeGuide/tree/v3/docs/splitCode/sliceLongFunctions.md)
* [React - Store hooks in separate files](https://github.com/UserBug/codeGuide/tree/v3/docs/react/storeHooksInSeparatedFiles.md)

**Read more:** [Wikipedia - Declarative programming](https://en.wikipedia.org/wiki/Declarative_programming);  
"Concepts, Techniques, and Models of Computer Programming", Peter Van Roy, Seif Haridi (2004)

---

### Functional Programming over Object-Oriented Programming

Functional programming is based on three ideas:

* **Pure functions** - the same arguments always give the same result.  
  The function does not change anything outside: no global variables, no requests to the server.
* **Immutability** - existing data is never changed. A new copy with changes is created instead.
* **Referential transparency** - a function call can be replaced with its result, and nothing will change.  
  It is a natural result of the first two ideas.

**Why it matters:** if several parts of the code change the same data, errors are very difficult to find:  
a component does not update, a server function remembers data of the previous request,
or the result depends on the order of calls.  
Pure functions are easy to test and safe to run in parallel.

```typescript
// Changes the original order, all other users of this object are affected
const addDiscount = (order: Order) => {
  order.total = order.total * 0.9;
  return order;
};

// Creates a new order, the original is not changed
const createDiscountedOrder = (order: Order) => ({
  ...order,
  total: order.total * 0.9,
});
```

Classes are not forbidden. Use them if a library requires it, or if an object really has to store its own state.

**Supported by rules:**

* [TypeScript - Use arrow functions](https://github.com/UserBug/codeGuide/tree/v3/docs/typeScript/useArrowFunctions.md)
* [React - Use functional setState updates](https://github.com/UserBug/codeGuide/tree/v3/docs/react/useFunctionalSetStateUpdates.md)
* [React - Save only plain serializable objects in Redux](https://github.com/UserBug/codeGuide/tree/v3/docs/react/saveOnlyPlainSerializableObjectsInRedux.md)

**Read more:** [Wikipedia - Functional programming](https://en.wikipedia.org/wiki/Functional_programming);  
["Functional-Light JavaScript"](https://github.com/getify/Functional-Light-JS), Kyle Simpson (2017)

---

### Event-Driven Architecture

The order of work is defined by **events**: user clicks, requests, messages from a queue.  
One part of the system creates an event, other parts listen and react to it. They do not need to know about each other.

JavaScript itself works in this way.  
It has one main thread, and the **Event Loop** takes the next task only when the previous one is finished.

**Why it matters:** nobody waits for the result of an event handler.  
If the handler returns a promise, its errors are not handled:
messages are lost, and the page stops responding without any explanation.  
Understanding this model also helps to avoid:

* memory leaks, when listeners are not removed,
* race conditions, when the code expects a specific order of events,
* deep nesting of callbacks.

**Supported by rules:**

* [TypeScript - Event handler should not return a promise](https://github.com/UserBug/codeGuide/tree/v3/docs/typeScript/eventHandlerShouldNotReturnAPromise.md)
* [TypeScript - Prefer Promise](https://github.com/UserBug/codeGuide/tree/v3/docs/typeScript/preferPromise.md)
* [Async - Handle all promises](https://github.com/UserBug/codeGuide/tree/v3/docs/async/handleAllPromises.md)
* [Split Code - Move Out Nested callbacks](https://github.com/UserBug/codeGuide/tree/v3/docs/splitCode/moveOutNestedCallbacks.md)

**Read more:** [Wikipedia - Event-driven architecture](https://en.wikipedia.org/wiki/Event-driven_architecture);  
"Designing Event-Driven Systems", Ben Stopford (2018)

---

## Design of the code structure

The first three principles are a part of [SOLID](https://en.wikipedia.org/wiki/SOLID),
a set of five principles for designing maintainable code.

### Single Responsibility Principle

Each module, class or function should have **only one reason to change**.

For example, one function validates a request, reads the database, applies business rules and formats the response.  
A small change in the format of the response forces you to test the work with the database again,
although they are not related.

**Why it matters:** functions with many responsibilities are long, difficult to name and dangerous to change.  
Small functions with clear names are easier to read, test and reuse.

**A simple check:** if you need the word "and" to name the function, it should be divided.

**Supported by rules:**

* [Split Code - Sustain Single Responsibility](https://github.com/UserBug/codeGuide/tree/v3/docs/splitCode/sustainSingleResponsibility.md)
* [Split Code - Slice Long Functions](https://github.com/UserBug/codeGuide/tree/v3/docs/splitCode/sliceLongFunctions.md)
* [Files - Separate entities by files](https://github.com/UserBug/codeGuide/tree/v3/docs/files/separateEntitiesByFiles.md)
* [React - Split Hooks if they reach the limit](https://github.com/UserBug/codeGuide/tree/v3/docs/react/splitHooksIfTheyReachLimit.md)

**Read more:** [Wikipedia - Single-responsibility principle](https://en.wikipedia.org/wiki/Single-responsibility_principle);  
"Agile Software Development, Principles, Patterns, and Practices", Robert C. Martin (2002)

---

### Interface Segregation Principle

The code should not depend on data and methods that it does not use.  
If a function needs only the ID and email of the user, do not pass the whole user with 30 fields.

**Why it matters:** a large argument creates a hidden dependency.  
When the `User` type changes, you have to check each function which receives it, even if the function uses only `id`.  
A small argument immediately shows what the function really needs.

```typescript
// It is not clear which fields are used
const sendInvitation = (user: User) => { /* ... */ };

// The contract is clear, and the function is easy to test
const sendInvitation = ({ id, email }: { id: string; email: string }) => { /* ... */ };
```

**Supported by rules:**

* [TypeScript - Use named arguments](https://github.com/UserBug/codeGuide/tree/v3/docs/typeScript/useDestructuringInFunctionsArguments.md)
* [React - Destructure props on one level](https://github.com/UserBug/codeGuide/tree/v3/docs/react/destructurePropsOnOneLevel.md)
* [React - Components must have typed props](https://github.com/UserBug/codeGuide/tree/v3/docs/react/componentsMustHaveTypedProps.md)

**Read more:** [Wikipedia - Interface segregation principle](https://en.wikipedia.org/wiki/Interface_segregation_principle);  
"Agile Software Development, Principles, Patterns, and Practices", Robert C. Martin (2002)

---

### Dependency Inversion Principle

Business logic should not depend on technical details: a specific database, a library for requests or a file system.  
Both of them should depend on an agreement between them (abstraction), for example on a function type.

**Why it matters:** if business logic directly uses a library, replacing this library affects dozens of files.  
If the logic receives a ready function, you can replace the tool in one place
and test the logic without a real database.

```typescript
// Business logic depends on a specific library
const getOrderTotal = async (orderId: string) => {
  const orderResponse = await axios.get(`/orders/${orderId}`);
  return calculateTotal(orderResponse.data);
};

// Business logic depends only on the agreement: "a function that returns an order"
type OrderTotalParams = {
  orderId: string;
  fetchOrder: (orderId: string) => Promise<Order>;
};

const getOrderTotal = async ({ orderId, fetchOrder }: OrderTotalParams) => {
  const order = await fetchOrder(orderId);
  return calculateTotal(order);
};
```

**Supported by rules:**

* [Split Code - Use One "third-party API" per file](https://github.com/UserBug/codeGuide/tree/v3/docs/splitCode/useOneThirdPartyApiPerFile.md)
* [TypeScript - No errors, warnings, or logs in the console](https://github.com/UserBug/codeGuide/tree/v3/docs/typeScript/noErrorsWarningsLogsInConsole.md)

**Read more:** [Wikipedia - Dependency inversion principle](https://en.wikipedia.org/wiki/Dependency_inversion_principle);  
"Agile Software Development, Principles, Patterns, and Practices", Robert C. Martin (2002)

---

### Separation of Concerns

The system should be divided into parts, and each part should solve its own task with minimal overlap.  
A typical server application has three layers:

1. **Transport** - receives the request and returns the response.
2. **Business logic** - applies rules of the product.
3. **Data access** - reads and writes the database.

The same idea works in user interfaces: components show data, hooks manage the state, services call the server.

**Why it matters:** if layers are mixed, a change in the format of the response can break a request to the database.  
Separated layers have **high cohesion** (related code is stored together)
and **low coupling** (unrelated code does not affect each other).

**Supported by rules:**

* [Split Code - Sustain Single Responsibility](https://github.com/UserBug/codeGuide/tree/v3/docs/splitCode/sustainSingleResponsibility.md)
* [React - Store hooks in separate files](https://github.com/UserBug/codeGuide/tree/v3/docs/react/storeHooksInSeparatedFiles.md)
* [Styles - Do not use inline styles](https://github.com/UserBug/codeGuide/tree/v3/docs/styles/doNotUseInlineStyles.md)

**Read more:** [Wikipedia - Separation of concerns](https://en.wikipedia.org/wiki/Separation_of_concerns);  
"Clean Architecture", Robert C. Martin (2017);  
"On the Role of Scientific Thought", Edsger W. Dijkstra (1974)

---

### Screaming Architecture

The top-level folders of the project should show **what the product does**, not which technical tools it uses.  
A plan of a building immediately shows if it is a library or a hospital.  
In the same way, folders `orders`, `billing` and `notifications` explain the product
much better than `controllers`, `services` and `models`.

**Why it matters:** when files are grouped by type, one feature is spread across the whole project.  
When files are grouped by module, the feature can be understood, changed or deleted as one unit.

**Supported by rules:**

* [Files - Screaming Architecture](https://github.com/UserBug/codeGuide/tree/v3/docs/files/screamingArchitecture.md)
* [Files - Self-described file names](https://github.com/UserBug/codeGuide/tree/v3/docs/files/selfDescribedFileNames.md)

**Read more:** [Robert C. Martin - Screaming Architecture](https://blog.cleancoder.com/uncle-bob/2011/09/30/Screaming-Architecture.html) (2011);  
[Wikipedia - Domain-driven design](https://en.wikipedia.org/wiki/Domain-driven_design)

---

### Modular Programming

The program is divided into independent modules.  
Each module hides its internal implementation and gives access only to a small and stable public part.  
This idea is called **information hiding**: a decision that can change in the future should be known only to one module.

**Why it matters:** without modules, one change can break many other places.  
Modules limit the number of affected files,
allow several engineers to work in parallel and can be tested independently.

**Supported by rules:**

* [Files - Separate exports](https://github.com/UserBug/codeGuide/tree/v3/docs/files/separateExports.md)
* [Files - Write README.md for each module](https://github.com/UserBug/codeGuide/tree/v3/docs/files/writeReadmeForEachModule.md)
* [Files - Avoid barrel files](https://github.com/UserBug/codeGuide/tree/v3/docs/files/avoidBarrelFiles.md)
* [Split Code - Shorten Files](https://github.com/UserBug/codeGuide/tree/v3/docs/splitCode/shortenFiles.md)
* [React - Keep Web and Native interfaces identical](https://github.com/UserBug/codeGuide/tree/v3/docs/react/keepWebAndNativeInterfacesIdentical.md)

**Read more:** [Wikipedia - Modular programming](https://en.wikipedia.org/wiki/Modular_programming);  
"A Philosophy of Software Design", John Ousterhout (2018);  
"On the Criteria To Be Used in Decomposing Systems into Modules", David L. Parnas (1972)

---

## Everyday decisions

### Clean Code

Code should be as easy to read as a well-written text.

* **Names** explain why something exists.  
  Classes are nouns (`Customer`), functions are verbs (`sendPayment`).
* **Functions** are small, do one thing and have few arguments.
* **Code explains itself.** Use a clear name instead of a comment.  
  Names of functions are also visible in error reports, and comments are not.

**Why it matters:** engineers read code much more often than they write it.  
Clear code speeds up code review, the search for errors, and the onboarding of new team members.

**Supported by rules:**

* [Naming convention - Use descriptive names](https://github.com/UserBug/codeGuide/tree/v3/docs/namingConvention/useDescriptiveNames.md)
* [Naming convention - Self-documenting code](https://github.com/UserBug/codeGuide/tree/v3/docs/namingConvention/selfDocumentingCode.md)
* [Naming convention - Verb in Function name](https://github.com/UserBug/codeGuide/tree/v3/docs/namingConvention/verbInFunctionName.md)
* [Split Code - Slice Long Functions](https://github.com/UserBug/codeGuide/tree/v3/docs/splitCode/sliceLongFunctions.md)
* [TypeScript - Remove commented-out code](https://github.com/UserBug/codeGuide/tree/v3/docs/typeScript/removeCommentedCode.md)

**Read more:** [Wikipedia - Code smell](https://en.wikipedia.org/wiki/Code_smell);  
"Clean Code: A Handbook of Agile Software Craftsmanship", Robert C. Martin (2008)

---

### Don't Repeat Yourself

Each piece of **knowledge** should be described only in one place of the system.  
The principle is about knowledge, not only about identical lines of code:

* The same business rule in the form and on the server is a duplicate, even if the code looks different.
* Two functions with the same code are not duplicates if they describe different business rules.

**Why it matters:** when a rule is stored in several places, it is easy to forget one of them.  
Such an error is hard to find, because each separate place looks correct.

**A simple check:** if one fact changes, do you need to update more than one place?

**Supported by rules:**

* [Split Code - Remove Duplicates](https://github.com/UserBug/codeGuide/tree/v3/docs/splitCode/removeDuplicates.md)
* [Naming convention - Global constants](https://github.com/UserBug/codeGuide/tree/v3/docs/namingConvention/constants.md)
* [Styles - Variables from Generic to Specific](https://github.com/UserBug/codeGuide/tree/v3/docs/styles/variablesFromGenericToSpecific.md)

**Read more:** [Wikipedia - Don't repeat yourself](https://en.wikipedia.org/wiki/Don%27t_repeat_yourself);  
"The Pragmatic Programmer", David Thomas, Andrew Hunt (2019)

---

### Keep It Simple

Choose the simplest correct solution. This principle is also known as KISS.

* Do not create abstractions "for the future".
* Do not optimize code before you have measured the problem.
* Do not replace a clear `if` with a "smart" construction only to save a few lines.
* If a direct function call is enough, do not add a message queue.

**Why it matters:** each additional layer has to be understood, tested and maintained.  
This principle balances all others: the goal is a working and maintainable product, not a perfect diagram.

**Supported by rules:**

* [The spirit of the law is above the letter](https://github.com/UserBug/codeGuide/tree/v3#the-spirit-of-the-law-is-above-the-letter)
* [Split Code - Reduce Heavy nesting](https://github.com/UserBug/codeGuide/tree/v3/docs/splitCode/reduceHeavyNesting.md)
* [React - Use Redux only for common data](https://github.com/UserBug/codeGuide/tree/v3/docs/react/useReduxOnlyForCommonData.md)
* [React - Memoize large components](https://github.com/UserBug/codeGuide/tree/v3/docs/react/memorizeLargeComponents.md)

**Read more:** [Wikipedia - KISS principle](https://en.wikipedia.org/wiki/KISS_principle);  
"The Art of Unix Programming", Eric S. Raymond (2003)

---

## Testing and performance

### Black Box Testing

A test checks only input and output, and does not know how the code works inside:

* **Function** - these arguments should give this result.
* **Server** - this request should give this response.
* **Component** - after this action the user should see this text.

**Why it matters:** tests that check the internal implementation fail after each refactoring,
even if everything works correctly.  
As a result, engineers are afraid to improve the code, and its quality goes down.

**Supported by rules:**

* [React Component testing - Test as a “black box”](https://github.com/UserBug/codeGuide/tree/v3/docs/reactComponentTesting/testAsBlackBox.md)
* [React Component testing - Do not test Snapshots](https://github.com/UserBug/codeGuide/tree/v3/docs/reactComponentTesting/doNotTestSnapshots.md)
* [React Component testing - Use at least "data-testid"](https://github.com/UserBug/codeGuide/tree/v3/docs/reactComponentTesting/useDataTestid.md)

**Read more:** [Wikipedia - Black-box testing](https://en.wikipedia.org/wiki/Black-box_testing);  
[testing-library - Guiding Principles](https://testing-library.com/docs/guiding-principles)

---

### Parallel Execution instead of Waterfall

JavaScript has one main thread, but it can wait for many requests at the same time.  
If operations do not depend on each other, start them together.  
**Waterfall** is the opposite situation: each operation waits for the previous one without a real need.

```typescript
// Waterfall: 1 second + 1 second = 2 seconds
const user = await fetchUser();
const settings = await fetchSettings();

// Parallel execution: 1 second
const [user, settings] = await Promise.all([fetchUser(), fetchSettings()]);
```

`Promise.all` fails as soon as one operation fails.  
Use `Promise.allSettled` if you need all results, even when some of the operations fail.

**Why it matters:** a page with 5 sequential requests can lose several seconds.  
In serverless functions, waiting time also costs money.  
It is one of the easiest ways to make the application faster.

**Supported by rules:**

* [Async - Prevent waterfall chains](https://github.com/UserBug/codeGuide/tree/v3/docs/async/preventWaterfallChains.md)
* [Async - Avoid await in loop](https://github.com/UserBug/codeGuide/tree/v3/docs/async/avoidAwaitInLoop.md)
* [Async - Use await only when data is needed](https://github.com/UserBug/codeGuide/tree/v3/docs/async/useAwaitOnlyWhenDataIsNeeded.md)
* [React - Use Suspense to prevent UI blocking](https://github.com/UserBug/codeGuide/tree/v3/docs/react/useSuspenseToPreventUiBlocking.md)

**Read more:** "You Don't Know JS: Async & Performance", Kyle Simpson (2015)

---

### Referential Equality and Memoization

JavaScript compares simple values (strings, numbers, booleans) by value,  
but objects, arrays and functions by **reference**, the place in memory:

```typescript
'text' === 'text'; // true
({ id: 1 }) === ({ id: 1 }); // false, because these are two different objects
```

React uses this comparison to decide if props have changed.  
If the parent creates a new object or function on each render,
the child component receives a "new" value and renders again, although the content is the same.

React has three tools for **memoization** (saving a previous result):

* `React.memo` - skips the render of a component if its props are the same.
* `useCallback` - saves a function between renders.
* `useMemo` - saves a calculated value between renders.

They work together: `React.memo` is useless if the parent always passes new objects and functions.  
Memoization also uses memory and makes the code more complex, so use it only where it is really needed.

In new projects this can be automated by [React Compiler](https://react.dev/learn/react-compiler).

**Why it matters:** unnecessary renders are one of the most common reasons for slow React applications.  
The same idea is important outside React, for example, for caching and finding duplicates.

**Supported by rules:**

* [React - Memoize large components](https://github.com/UserBug/codeGuide/tree/v3/docs/react/memorizeLargeComponents.md)
* [React - Reduce function re-creation](https://github.com/UserBug/codeGuide/tree/v3/docs/react/reduceFunctionsReCreation.md)
* [React - Use useRef for transient values](https://github.com/UserBug/codeGuide/tree/v3/docs/react/useRefForTransientValues.md)

**Read more:** react.dev - [memo](https://react.dev/reference/react/memo),
[useMemo](https://react.dev/reference/react/useMemo),
[useCallback](https://react.dev/reference/react/useCallback)

---

[Back to Code Guide - Principles](https://github.com/UserBug/codeGuide/tree/v3/docs/principles)

[Back to Code Guide - Readme](https://github.com/UserBug/codeGuide/tree/v3)

---
Copyright © 2017 - 2027 Stas Kochenkov
