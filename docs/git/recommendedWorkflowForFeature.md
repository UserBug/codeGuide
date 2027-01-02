## Git - Recommended workflow for Feature

This document contains only the steps with the feature branch.  
The full process, from the task to the tested result, is described in the
[Feature workflow](https://github.com/UserBug/codeGuide/tree/v3/docs/workflows/featureWorkflow.md).

1. Pull the latest changes of the develop branch.
2. Create a feature branch from the develop branch.  
   Follow the [template of the name](https://github.com/UserBug/codeGuide/tree/v3/docs/git/featureBranchNameShouldStartWithTicketId.md).
3. Commit after each finished step and push frequently.  
   Start each [commit message](https://github.com/UserBug/codeGuide/tree/v3/docs/git/commitMessageShouldStartWithTicketId.md) with the ticket ID.
4. Regularly merge new changes from the develop branch into the feature branch and resolve conflicts.  
   Always do it before you create a Pull Request.
5. Create a Pull Request to the develop branch.
6. Add fixes after the [review](https://github.com/UserBug/codeGuide/tree/v3/docs/workflows/reviewWorkflow.md) as new commits to the same branch.
7. Squash the commits and merge the feature branch into the develop branch  
   when all automated checks are successful and the Pull Request is approved.
8. Remove the feature branch.

Related:  
[Code Guide - Workflows - Feature workflow](https://github.com/UserBug/codeGuide/tree/v3/docs/workflows/featureWorkflow.md)  
[Code Guide - Workflows - Review workflow](https://github.com/UserBug/codeGuide/tree/v3/docs/workflows/reviewWorkflow.md)  
[Code Guide - Git - Recommended workflow for Integration](https://github.com/UserBug/codeGuide/tree/v3/docs/git/recommendedWorkflowForIntegration.md)

---

[Back to Code Guide - Git](https://github.com/UserBug/codeGuide/tree/v3/docs/git)

[Back to Code Guide - Readme](https://github.com/UserBug/codeGuide/tree/v3)

---
Copyright © 2017 - 2027 Stas Kochenkov
