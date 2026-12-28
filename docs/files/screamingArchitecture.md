## Files - Screaming Architecture - Group files by modules and not by type

You need to change one particular module much more often than all files with constants in the project.  
Grouping files by modules has these benefits:

* It is easier to find all the files that belong to the module.
* It is much easier to replace the module or change its structure.
* Each module becomes independent and can be implemented using a different architecture that better meets the
  requirements.

The top-level folders should show what the product does (profile, billing),  
not which technical tools it uses (hooks, services).

[Screaming Architecture - Uncle Bob](https://blog.cleancoder.com/uncle-bob/2011/09/30/Screaming-Architecture.html)

Related:  
[Code Guide - Software engineering principles - Screaming Architecture](https://github.com/UserBug/codeGuide/tree/v3/docs/principles/softwareEngineeringPrinciples.md#screaming-architecture)  
[Code Guide - Files - Write README.md for each module](https://github.com/UserBug/codeGuide/tree/v3/docs/files/writeReadmeForEachModule.md)

##### ❌ BAD

```
src
    components
        ProfileCard.tsx
        UserAvatar.tsx
    hooks
        useUserProfile.ts
    services
        fetchProfile.ts
    constants
        profileConstants.ts
```

##### ✔ GOOD

```
src
    modules
        profile
            components
                ProfileCard.tsx
                UserAvatar.tsx
            hooks
                useUserProfile.ts
            services
                fetchProfile.ts
            constants.ts
            types.ts
        authorization
            login
            signup
        billing
            components
            services
```

**Automation:** code review and instructions for code agents (`AGENTS.md`)

---

[Back to Code Guide - Files](https://github.com/UserBug/codeGuide/tree/v3/docs/files)

[Back to Code Guide - Readme](https://github.com/UserBug/codeGuide/tree/v3)

---
Copyright © 2017 - 2027 Stas Kochenkov
