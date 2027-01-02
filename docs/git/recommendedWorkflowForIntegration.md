## Git - Recommended workflow for Integration

It is recommended to use an integration branch  
if several engineers develop changes in parallel  
and these changes must be released together.

Roles and limits for agents are the same as in the
[Feature workflow](https://github.com/UserBug/codeGuide/tree/v3/docs/workflows/featureWorkflow.md).  
Rules for review are the same as in the
[Review workflow](https://github.com/UserBug/codeGuide/tree/v3/docs/workflows/reviewWorkflow.md).  
__Lead__ is additionally responsible for the common technical design and for the result of the integration.

### Preparation

1. __Agent__ collects context for all tasks of the release and finds dependencies between them.
2. __Lead__ makes decisions about the common technical design:  
   boundaries between tasks, shared types and agreements between modules.
3. __Agent__ writes the design down, and __Lead__ approves it.  
   Agents of all __Engineers__ use this document as context.  
   Without it, each agent creates its own solution, and these solutions do not fit together.
4. __Lead__ distributes tasks among the engineers.
5. __Agent__ creates an integration branch from the develop branch.

### Development

6. Each task goes through the full
   [Feature workflow](https://github.com/UserBug/codeGuide/tree/v3/docs/workflows/featureWorkflow.md),
   including the review, but with the __integration__ branch instead of the develop branch.
7. __Agent__ regularly merges all new changes from the develop branch into the integration branch,  
   resolves simple conflicts and runs automated checks.  
   If a conflict affects business logic, the __Lead__ decides how to resolve it.

### Review

8. __Agent__ creates a Pull Request to the develop branch, describes the changes and adds at least one __Reviewer__.  
   Automated checks must be successful before the review.
9. __Agent reviewer__ checks the changes in a new session and returns a list of findings with evidence.  
   Separate features are already reviewed, so the main goal is to find problems between them:  
   broken agreements, duplicates, different solutions to the same problem.  
   An integration branch usually contains many changes, so it is recommended to use several independent agents.
10. __Lead__ validates each finding and decides which of them should be fixed.
11. __Reviewer__ looks through the code and approves it or leaves comments in the Pull Request.  
    It should be a Senior Engineer who understands the architecture, business goals and risks of the whole release.
12. __Tester__ checks all acceptance criteria for all tasks and approves the result.  
    __Agent__ can prepare and run automated integration and end-to-end tests for it.  
    (Steps #11 and #12 can be executed in parallel or reversed.)
13. If edits are necessary, they are made in a new feature branch, starting from step #6.

### Completion

14. __Agent__ merges the integration branch into the develop branch WITHOUT squashing the commits if:
    * all automated checks are successful,
    * there are no open issues with Critical or High priority,
    * the __Lead__, the __Reviewer__ and the __Tester__ have approved the changes.

---

Read more:  
[How to Make Code Review More Effective in the AI Era](https://github.com/UserBug/software-development-handbook/blob/main/en/articles/code-review-best-practices.md)

Related:  
[Code Guide - Principles - Wise Agent Usage](https://github.com/UserBug/codeGuide/tree/v3/docs/principles/wiseAgentsUsage.md)  
[Code Guide - Workflows - Feature workflow](https://github.com/UserBug/codeGuide/tree/v3/docs/workflows/featureWorkflow.md)  
[Code Guide - Workflows - Review workflow](https://github.com/UserBug/codeGuide/tree/v3/docs/workflows/reviewWorkflow.md)  
[Code Guide - Git - Recommended workflow for Feature](https://github.com/UserBug/codeGuide/tree/v3/docs/git/recommendedWorkflowForFeature.md)

---

[Back to Code Guide - Git](https://github.com/UserBug/codeGuide/tree/v3/docs/git)

[Back to Code Guide - Readme](https://github.com/UserBug/codeGuide/tree/v3)

---
Copyright © 2017 - 2027 Stas Kochenkov
