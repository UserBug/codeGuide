## Files - Write README.md for each module

Each module should have one `README.md` file in its root folder.  
It explains what the module does and what can be used from it, so nobody has to read the code to find this out.  
It helps new team members, reviewers and code agents to find the right module and use it correctly.

### What is a module folder

* It handles one single flow.
* It contains functions and data structures with the same purpose.
* Code outside the module imports only what the module exports.

| Type of module        | Example                             |
|-----------------------|-------------------------------------|
| Feature               | `src/modules/profile/`              |
| Infrastructure module | `src/infrastructure/appLogger/`     |
| Reusable component    | `src/components/Button/`            |
| Service               | `src/services/payment/`             |
| Shared types          | `packages/types/src/order/`         |
| Script                | `scripts/checkOrderQueue/`          |

### What is not a module folder

Never add `README.md` to these folders:

* Files grouped by type or role: `reducers/`, `utils/`.
* A layer inside a module: `src/modules/profile/services/`.
* A parent folder that contains modules: `src/modules/`.
* Test folders: `__tests__/`, `__mocks__/`, `fixtures/`.

### What to write

* **Description** - the purpose of the module in a few sentences.
* **Public exports** - only the exports that should be used outside the module, not every `export` in the code.  
  Give the file and the name of the function or data structure for each of them.
* **Behavior** - a short list with the main logic: what the module does and what it allows the user to do.

For a script, add the **Setup** section, and write the command to run it in **Public exports**.

### What not to write

* Internal structure of the module or a description of each file.
* Edge cases, error handling or planned work.

These details change often, so the document quickly becomes outdated.  
They should be clear from the code, tests and tickets.

##### ❌ BAD

```markdown
# Profile

## Files

- `components/ProfileCard.tsx` - component with a card
- `services/fetchProfile.ts` - sends a request, repeats it 3 times after an error
- `constants.ts` - constants

## Plans

- Add a video to the profile
```

##### ✔ GOOD

```markdown
# Profile

Shows the profile of the user and allows the user to edit it.

## Public exports

- `components/ProfileCard.tsx` - `ProfileCard`
- `hooks/useUserProfile.ts` - `useUserProfile`
- `types.ts` - `UserProfile`

## Behavior

- Shows the name, photo and contacts of the user.
- The user can change the name and upload a new photo.
- Changes are visible in all parts of the application immediately after saving.
```

**Automation:** code review and instructions for code agents (`AGENTS.md`)

Related:  
[Code Guide - Files - Screaming Architecture](https://github.com/UserBug/codeGuide/tree/v3/docs/files/screamingArchitecture.md)  
[Code Guide - Naming convention - Self-documenting code](https://github.com/UserBug/codeGuide/tree/v3/docs/namingConvention/selfDocumentingCode.md)  
[Code Guide - Software engineering principles - Modular Programming](https://github.com/UserBug/codeGuide/tree/v3/docs/principles/softwareEngineeringPrinciples.md#modular-programming)

---

[Back to Code Guide - Files](https://github.com/UserBug/codeGuide/tree/v3/docs/files)

[Back to Code Guide - Readme](https://github.com/UserBug/codeGuide/tree/v3)

---
Copyright © 2017 - 2027 Stas Kochenkov
