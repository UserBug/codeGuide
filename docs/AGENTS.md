# Code Standards For Agents

Short version of the [Code Guide](https://github.com/UserBug/codeGuide/tree/v3).
Follow these rules in all code you create or modify. Rules of the project have
priority over this file.

## Workflow

- Fix only the files you create or modify. Do not refactor unrelated code.
- Choose the simplest correct solution. Do not add abstractions "for the
  future" and do not optimize without a measured problem.
- Do not add an npm package without approval. After approval, add the date,
  author, and purpose to `package.md`.
- Run ESLint, type checks, and related tests as the last step. Fix all errors
  and warnings in the files you changed.

## Naming

- `camelCase`: variables, functions, arguments, properties, CSS classes.
- `PascalCase`: classes, types, enums, React components.
- `UPPER_SNAKE_CASE`: global constants with a primitive value. Allowed for
  static arrays and objects that never change. Function results stay in
  `camelCase`.
- `kebab-case` in lowercase: URL paths.
- Function names contain a verb: `createUser`, `fetchOrders`, `handleSubmit`.
- Boolean variables start with `is`, `has`, `should`, or `can`. Functions do
  not: use `checkIsActive`, not `isActive`. The same for type guards:
  `checkIsProduct = (value: unknown): value is Product`.
- Event handlers: `on` for props, `handle` for functions: `onClick={handleClick}`.
- Use full descriptive names with at least 2 characters. Exceptions: `i`, `j`,
  `k`, `x`, `y`, `_`.
- Banned names: `data`, `info`, `temp`, `tmp`, `val`, `item`, `obj`, `arr`,
  `str`, `num`, `cb`, `ret`, `res`, `err`, `fn`.
- Do not start names with `New`, `Class`, `for`, `await`, `let`, `var`, or
  `const`. Lowercase `new` and `class` are allowed: `newPassword`, `className`.
- Use a leading `_` only for unused arguments: `_event`.
- Write comments only to explain **why**. Names must explain **what**.
- TODO format: `// TODO(fullName): [TICKET-ID] Description`. No `FIXME`. Ask for
  the name and ticket if you do not know them, never invent them.

## Files

- Group files by module (`profile/`, `billing/`), not by type (`hooks/`,
  `services/`) at the top level.
- Name a file after its content: `calculateTaxAmount.ts`, `UserSession.ts`,
  `constants.ts`. Banned: `utils.ts`, `module.ts`, `class.ts`, `hoc.tsx`,
  `middleware.ts`.
- One entity in a file: use `export default` with the same name as the file.
  Several entities: export each one separately, never as one object.
- Do not export `let` variables. Do not create circular imports.
- No barrel files (`export * from`, `export { … } from`). Import directly from
  the source file, also for large libraries: `@mui/material/Button`.
- Treat import paths as case-sensitive.

## Module README.md

- Write one `README.md` in the root folder of each module. Update it when public
  exports or behavior change.
- A module is a folder with code that serves one purpose, for example `profile/`
  or `billing/`. Other code uses only its public exports.
- NEVER add a `README.md` to folders that only group files, such as `utils/`,
  `hooks/`, or `modules/`.
- Content:
  - Description: the purpose of the module.
  - `## Public exports`: only exports intended for use outside the module. Give
    the file and the function or data structure for each one.
  - `## Behavior`: a short list of what the module does and what it allows the
    user to do.
- Do NOT describe internal structure, separate files, edge cases, error
  handling, or planned work.

## Limits

- File: 400 lines. Function or hook: 100 lines. Test files have no limit.
- Nesting of `if`, `for`, `while`, `switch`: 3 levels. Complexity: 15.
- Nested callbacks: aim for 1 level, maximum 2. In tests: 3.
- Hook: 3 arguments and 4 imported files.
- When a limit is reached, move logic to new functions and files.

## Functions And Modules

- One function does one thing. If its name needs "and", split it.
- Prefer pure functions and immutable data. Do not modify arguments.
- Prefer `map`, `filter`, `reduce` over manual loops.
- Do not duplicate business rules. Keep each rule and constant in one place.
  Do not merge functions that only look the same but have different meaning.
- Call a third-party library or API only from its own adapter file. Business
  logic uses the adapter. One file works with one third-party API.

## TypeScript

- Write new code in TypeScript. Use JSDoc types only in JavaScript projects.
- Use `type` or `interface`, not `enum`. Describe a list of possible values with
  a union `type`: `"small" | "large"`.
- Use arrow functions, unless the function needs its own `this`.
- More than one argument: use one destructured object. Accept only the fields
  the function needs.
- Destructure one level at a time. Use `?.` for deep paths.
- Return early: check conditions at the beginning of the function, and return
  immediately if no calculations are needed.
- Initialize empty variables and properties with `null`, not `undefined`.
- Always use semicolons.
- In classes, use public fields and arrow methods. Add a constructor only when
  necessary.
- No `console.*`. Use the application logger. Do not log private data.
- Remove commented-out code.
- Write code and comments only in English. Get all user-facing text from the
  translation function.

## Async

- Prefer `async`/`await` and promises over callbacks.
- Handle every promise: `await` it, return it, or add `.catch()`.
- Event handlers, timers, and emitters receive a synchronous `() => void`
  function. Handle errors of async work inside it.
- A callback can be async if its caller waits for the promise and handles its
  errors: React Actions (`useActionState`, `startTransition`, form `action`),
  AWS Lambda handlers.
- No `await` in loops. Use `Promise.all()`, or `Promise.allSettled()` if some
  operations may fail. Exception: each step needs the previous result, or the
  server limits parallel requests.
- Start independent operations together. Use sequential `await` only for
  dependent operations.
- Place `await` where the result is used, not before conditions that may skip
  it.

## React

### Components

- Describe props with a `type` or `interface` named `<ComponentName>Props`. No
  `propTypes` and `defaultProps` in React 19 and newer.
- Destructure props in the arguments, one level only. Set default values there.
- Controlled components use `value` and `onChange` with the same data shape.
- Web and Native versions of a component have the same name, file structure,
  props, and test IDs. Keep shared types and logic in one place.

### Hooks

- Prefixes: `[stateUser, setStateUser]`, `refInput`, `contextTheme`.
- Call hooks only at the top level of components and other hooks.
- Move component logic to custom hooks in separate files: `useUserProfile.ts`.
- If the new state depends on the previous one, use
  `setStateCount((prevCount) => prevCount + 1)`.
- Use `useRef` for values that change often and are not shown in the markup:
  mouse position, scroll, timer ID.

### State

- Use local state by default. Use Redux only if the client must store the data
  and work with it, the data must survive unmount, or it is used by components
  without a close common parent.
- Store only plain serializable data in Redux. No functions, promises, class
  instances, `Date`, `Map`, or `Set`.
- Read Redux data with `useSelector` and dispatch actions with `useDispatch`, in
  components and hooks. Do not use `connect()`, it is deprecated.
- Each component reads only the small piece of Redux data it needs. Do not read
  a large object in a parent to pass its parts down through props.
- Avoid context. Prefer props and composition.

### Performance

- Do not create functions, objects, or arrays in JSX. Move static values outside
  the component, use `useCallback` and `useMemo` for the others.
- Use `React.memo` only for components that are slow to render and often receive
  the same props: large forms, charts, tables, list items.
- If React Compiler is enabled in project add `useCallback`, `useMemo`, `React.memo` as manual
  memoization only in special cases.
- Hide large, often toggled components with `<Activity mode="hidden">` (React
  19.2 and newer), it also stops their Effects. Outside of React, use the
  `hidden` attribute. Use conditional rendering for small or rarely opened ones.
- Long lists: `content-visibility: auto` on Web, `FlatList` on Native.
- Use `Suspense` around slow parts instead of blocking the whole page.
- Load pages and large optional components with `lazy()`. Preload the next pages
  only after the first render, with `requestIdleCallback` and a fallback.

## Styles

- No inline styles. Use CSS classes, or `StyleSheet.create` in React Native.
  Exception: values that change very often, set them through a ref.
- Select elements by class, not by tag structure (`div > div`). Avoid useless
  nesting.
- Use variables for all colors, sizes, and indents, except `0` and `100%`. Keep
  them in theme files. Prefer CSS variables.
- Build variables in 3 levels: value (`MAIN_RED_COLOR`), purpose
  (`ERROR_COLOR`), component (`ERROR_POPUP_TEXT_COLOR`). Do not use the value
  level directly in components.
- Define colors without opacity.
- Use the same variable names as in the design tool.
- Use global classes `.RTL` and `.LTR` for language direction, not conditions in
  JSX.

## Tests

- Test behavior through the public interface: props, user events, visible
  result, handler calls. Never check internal state or call internal methods.
- No snapshots.
- Use Jest with React Testing Library or React Native Testing Library. Do not
  use Enzyme.
- Place tests in `__tests__/` and mocks in `__tests__/__mocks__/`. Name:
  `UserCard.test.tsx`.
- Wrap all tests in a root `describe` with the name of the tested entity. Use
  `it` inside.
- Set `data-testid` (Web) or `testID` (Native) on the root element of each
  component. Default value is the component name. Inner elements:
  `UserCardSaveButton`.
- Find elements at least by test ID. Role or label is better if the element has
  a stable one. Never use CSS classes or markup structure.

## Exceptions

- Do not use `eslint-disable` by default. Fix the code first.
- If it is impossible, disable one specific rule on the smallest part of the
  code and explain why:
  `// eslint-disable-next-line <rule> -- <reason>`.
- If the same ignore is needed in many places, create one adapter and keep the
  ignore only there.
- Small change in a large legacy file: do not refactor the whole file. Propose a
  refactoring ticket, then add a TODO with its ID and a specific ignore.
- New files and functions have no legacy exceptions.

## Git

- Branch: `type/TICKET-ID-short-description`. Types: `feature`, `bug`, `fix`,
  `hotfix`. Example: `feature/JIRA-1111-add-user-profile`.
- Commit message: `[TICKET-ID] Description`.
- One branch contains one feature. Keep it short-lived and update it from the
  main branch often.
- Squash commits when a feature branch is merged. Do not squash an integration
  branch.
