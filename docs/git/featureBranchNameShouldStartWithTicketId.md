## Git - Feature branch name should start with type and ticket id

Availability of ticket id in name of the feature branch,  
allows people and issue tracking systems (JIRA) find and show valid links to the branch in Git repo.  
The type of the branch shows the purpose of changes and allows you to automatically add labels to the Pull Request.  
A code agent can create the branch, if it knows the ticket id and this template.

__Template__: `type/TICKET-ID-short-description`

* **type** - `feature`, `bug`, `fix` or `hotfix`
* **TICKET-ID** - id in uppercase, exactly as in the issue tracking system
* **short-description** - a few words in the kebab case

##### ❌ BAD

```
// Ticket id is missing
my-new-feature

// Type is missing
JIRA-1111-fix-styles

// Unknown type
task/JIRA-1111-update-api

// Wrong register or separators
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

**Automation:** GitHub Action or another check of the Pull Request, which compares the name with the template:

```
^(feature|bug|fix|hotfix)/[A-Z]+-[0-9]+(-[a-z0-9]+)+$
```

[bigbrassband.atlassian.net - How to link commits, branches and pull requests to a Jira issue?](https://bigbrassband.atlassian.net/wiki/spaces/GITCLOUD/pages/1503526923)

Related: [Code Guide - Git - Commit message should start with ticket ID](https://github.com/UserBug/codeGuide/tree/v3/docs/git/commitMessageShouldStartWithTicketId.md)

---

[Back to Code Guide - Git](https://github.com/UserBug/codeGuide/tree/v3/docs/git)

[Back to Code Guide - Readme](https://github.com/UserBug/codeGuide/tree/v3)

---
Copyright © 2017 Stanislav Kochenkov
