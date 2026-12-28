## Git

### Basic Foundation

Any branching strategies or approaches adopted in the repository should extend the Basic Foundation:

#### Commit often and push frequently

* Helps to roll back to a specific working version.
* Helps to share work in order to test it, get feedback, and identify dependencies.
* Provides context.  
  [GitHub - Commit and push your changes](https://docs.github.com/en/get-started/using-github/github-flow#make-changes)

#### A feature branch serves the engineer

* It can contain any raw and unfinished code.
* It is not stable and can be changed or deleted by the engineer at any time.
* Internal commits should primarily help the engineer.

#### A Pull Request is a confirmation from the engineer that everything is ready

* The acceptance criteria are met.
* The Definition of Done is met.
* All tests have passed.
* The engineer is ready to receive feedback from the reviewers.

#### The main branch of the project should always be tested and stable

---

### Recommended branching strategies:

* [Microsoft - Git branching guidance](https://learn.microsoft.com/en-us/azure/devops/repos/git/git-branching-guidance)  
  Feature branches, a stable main branch and separate release branches. Similar to the original GitLab Flow.
* [GitHub flow](https://docs.github.com/en/get-started/using-github/github-flow)  
  The simplest option: only the main branch and feature branches.

---

### Feature branch recommendations

* Should have a short life.
* Should contain only one feature.
* Should contain changes from only one engineer.
* Should frequently pull changes from the main branch.
* Should have all its commits squashed before it is merged into the main branch.
* Should be removed after it is merged into the main branch.

---

### Other rules

* [Feature branch name should start with type and ticket ID](https://github.com/UserBug/codeGuide/tree/v3/docs/git/featureBranchNameShouldStartWithTicketId.md) 
* [Commit message should start with ticket ID](https://github.com/UserBug/codeGuide/tree/v3/docs/git/commitMessageShouldStartWithTicketId.md)  
* [Recommended workflow for Feature](https://github.com/UserBug/codeGuide/tree/v3/docs/git/recommendedWorkflowForFeature.md)  
* [Recommended workflow for Integration](https://github.com/UserBug/codeGuide/tree/v3/docs/git/recommendedWorkflowForIntegration.md)  

---

[Back to Code Guide - Readme](https://github.com/UserBug/codeGuide/tree/v3)  

---
Copyright © 2017 - 2027 Stas Kochenkov 
