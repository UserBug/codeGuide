## Git - Feature branch name should start with type and ticket ID

A **ticket ID** in the name of the feature branch helps:

* people and issue tracking systems (Jira) to find the branch and show valid links to it in the Git repository,
* a code agent to find the task, read its context (description, acceptance criteria, comments) and update its status,  
  if the agent has access to the issue tracking system.

The **type** of the branch shows the purpose of changes and helps:

* to add labels to the Pull Request automatically,
* to start only the related parts of Continuous Integration and Continuous Delivery (CI/CD).  
  For example, `hotfix` can start a faster release process, and `feature` can start the full set of tests.

A code agent can create the branch if it knows the ticket ID and this template.

__Template__: `type/TICKET-ID-short-description`

* **type** - `feature`, `bug`, `fix` or `hotfix`
* **TICKET-ID** - the ID in uppercase, exactly as in the issue tracking system
* **short-description** - a few words in kebab case

##### ❌ BAD

```
// Ticket ID is missing
my-new-feature

// Type is missing
JIRA-1111-fix-styles

// Unknown type
task/JIRA-1111-update-api

// Wrong letter case or separators
Feature/jira-1111-lowercase-id
hotfix_JIRA-1111_wrong_separators
```

##### ✔ GOOD

```
feature/JIRA-1111-add-user-profile
bug/JIRA-2222-header-alignment-on-mobile
fix/JIRA-3333-typo-in-page-title
hotfix/JIRA-4444-login-is-not-available
```

**Automation:** GitHub Action or another check of the Pull Request that compares the name with the template:

```
^(feature|bug|fix|hotfix)/[A-Z]+-[0-9]+(-[a-z0-9]+)+$
```

[Atlassian - Reference work items in your development spaces](https://support.atlassian.com/jira-software-cloud/docs/reference-issues-in-your-development-work/)

Related: [Code Guide - Git - Commit message should start with ticket ID](https://github.com/UserBug/codeGuide/tree/v3/docs/git/commitMessageShouldStartWithTicketId.md)

---

[Back to Code Guide - Git](https://github.com/UserBug/codeGuide/tree/v3/docs/git)

[Back to Code Guide - Readme](https://github.com/UserBug/codeGuide/tree/v3)

---
Copyright © 2017 - 2027 Stas Kochenkov
