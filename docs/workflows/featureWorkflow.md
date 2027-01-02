## Workflows - Feature workflow

This workflow describes the full path of a feature: from reading the task to merging the tested code.  
Only the steps with the branch are described in
[Git - Recommended workflow for Feature](https://github.com/UserBug/codeGuide/tree/v3/docs/git/recommendedWorkflowForFeature.md).

Routine work is done by a code agent, decisions are made by people.  
An agent can perform a step without risk if its result is easy to check and easy to undo.

**Each result of an agent is a draft until a person has reviewed and accepted it.**  
This applies to the collected context, the plan, the code, and the findings of a review.  
An agent prepares and checks the work, but it does not accept its own result or the result of another agent:  
[Principles - Wise Agent Usage - Hands must always be on the wheel](https://github.com/UserBug/codeGuide/tree/v3/docs/principles/wiseAgentsUsage.md#the-rule-hands-must-always-be-on-the-wheel)

| Role               | Responsibility                                                                                                                               |
|--------------------|----------------------------------------------------------------------------------------------------------------------------------------------|
| __Agent__          | Collects context, prepares plans, creates branches, writes code and tests, runs checks, creates Pull Requests                                |
| __Agent reviewer__ | A separate agent that looks for problems. It does not change the code and does not approve it                                                |
| __Engineer__       | A person who makes technical decisions, reviews the results of agents and is responsible for all code in the branch, also for generated code |
| __Reviewer__       | A person with good knowledge of this area, makes the final decision about the code                                                           |
| __Tester__         | A person who confirms that the product works as described in the requirements                                                                |

The __Engineer__ can do any step of the __Agent__ manually, but not the other way around.

### Preparation

1. __Agent__ reads the task, collects context (code, documentation, related tasks) and prepares a list of open questions.
2. __Engineer__ checks the context, answers the questions and makes technical decisions.
3. __Agent__ prepares a plan: small steps, expected behavior, constraints and test scenarios.  
   Test scenarios are based on the requirements, not on the future code.
4. __Engineer__ corrects and approves the plan. The development starts only after this approval.
5. __Agent__ creates a feature branch from the develop branch.  
   The [name of the branch](https://github.com/UserBug/codeGuide/tree/v3/docs/git/featureBranchNameShouldStartWithTicketId.md)
   contains the ticket ID, so the issue tracking system can connect them automatically,  
   and the __Agent__ can find the task and update its status.

### Development

6. __Agent__ writes the code and unit tests, and creates a commit after each step of the plan.
7. __Agent__ merges all new changes from the develop branch into the feature branch and resolves simple conflicts.  
   If a conflict affects business logic, the __Engineer__ decides how to resolve it.
8. __Agent__ runs automated checks (linter, type check, tests) and fixes errors.
9. __Engineer__ reviews the solution design and key quality attributes (security, maintainability, scalability),  
   and checks the main scenario in the running application.
   * Small mistakes: return to step #6.
   * The solution is wrong: return to step #2.

### Review and testing

10. After the __Engineer__ has accepted the result of step #9,
    the __Agent__ creates a Pull Request to the develop branch, describes the changes and adds at least one __Reviewer__.  
    Automated checks start for each Pull Request and must be successful before the review.
11. The Pull Request goes through the [Review workflow](https://github.com/UserBug/codeGuide/tree/v3/docs/workflows/reviewWorkflow.md)
    until the __Reviewer__ approves it.
12. __Tester__ checks all acceptance criteria and approves the result.  
    __Agent__ can prepare and run automated tests for it.  
    (Steps #11 and #12 can be executed in parallel or reversed.)
13. If the __Tester__ finds a problem, return to step #6.

### Completion

14. __Agent__ merges the feature branch into the develop branch, squashes the commits, and removes the feature branch only if:
    * all automated checks are successful,
    * there are no open issues with Critical or High priority,
    * the __Reviewer__ and the __Tester__ have approved the changes.
15. __Agent__ prepares automated end-to-end tests in a separate task. __Tester__ approves their scenarios.

### Who accepts the results of an agent

No result of an agent goes to the next stage without a review by a person.

| Result of an agent                          | Who reviews and accepts it                                                 | Step    |
|---------------------------------------------|----------------------------------------------------------------------------|---------|
| Context and open questions                  | __Engineer__                                                               | #2      |
| Plan and test scenarios                     | __Engineer__                                                               | #4      |
| Code, unit tests and resolved conflicts     | __Engineer__, then __Reviewer__                                            | #9, #11 |
| Pull Request and its description            | __Engineer__, then __Reviewer__                                            | #11     |
| Findings of the __Agent reviewer__          | __Engineer__ validates each finding, __Reviewer__ makes the final decision | #11     |
| Automated tests for the acceptance criteria | __Tester__                                                                 | #12     |
| Merge into the develop branch               | Allowed only after the approval of the __Reviewer__ and the __Tester__     | #14     |
| Automated end-to-end tests                  | __Tester__ approves the scenarios                                          | #15     |

The only exception is creating a branch (step #5): its result is easy to check and easy to undo.

### Limits for agents

These limits should be controlled by repository settings and access rights, not only by instructions.  
An agent must not:

* push changes directly to the develop or main branch,
* rewrite published history or remove other people's branches,
* approve a Pull Request instead of a person,
* turn off checks or change expected results of tests to make them successful.

Related:  
[Code Guide - Workflows - Review workflow](https://github.com/UserBug/codeGuide/tree/v3/docs/workflows/reviewWorkflow.md)  
[Code Guide - Git - Recommended workflow for Feature](https://github.com/UserBug/codeGuide/tree/v3/docs/git/recommendedWorkflowForFeature.md)  
[Code Guide - Git - Recommended workflow for Integration](https://github.com/UserBug/codeGuide/tree/v3/docs/git/recommendedWorkflowForIntegration.md)  
[Code Guide - Principles - Wise Agent Usage](https://github.com/UserBug/codeGuide/tree/v3/docs/principles/wiseAgentsUsage.md)

---

[Back to Code Guide - Workflows](https://github.com/UserBug/codeGuide/tree/v3/docs/workflows)

[Back to Code Guide - Readme](https://github.com/UserBug/codeGuide/tree/v3)

---
Copyright © 2017 - 2027 Stas Kochenkov
