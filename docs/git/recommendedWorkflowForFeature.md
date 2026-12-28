## Git - Recommended workflow for Feature

Routine work is done by a code agent, decisions are made by people.  
An agent can perform a step without risk if its result is easy to check and easy to undo.

| Role               | Responsibility                                                                                  |
|--------------------|-------------------------------------------------------------------------------------------------|
| __Agent__          | Collects context, creates branches, writes code and tests, runs checks, creates Pull Requests   |
| __Agent reviewer__ | A separate agent that looks for problems but does not change the code                           |
| __Engineer__       | Makes technical decisions and is responsible for all code in the branch, also for generated code |
| __Reviewer__       | A person with good knowledge of this area, makes the final decision about the code              |
| __Tester__         | Confirms that the product works as described in the requirements                                |

The __Engineer__ can do any step of the __Agent__ manually, but not the other way around.

### Preparation

1. __Agent__ reads the task, collects context (code, documentation, related tasks) and prepares a list of open questions.
2. __Engineer__ checks the context, answers the questions and makes technical decisions.
3. __Agent__ prepares a plan: small steps, expected behavior, constraints and test scenarios.  
   Test scenarios are based on the requirements, not on the future code.
4. __Engineer__ corrects and approves the plan.
5. __Agent__ creates a feature branch from the develop branch.  
   The [name of the branch](https://github.com/UserBug/codeGuide/tree/v3/docs/git/featureBranchNameShouldStartWithTicketId.md)
   contains the ticket ID, so the issue tracking system can connect them automatically.

### Development

6. __Agent__ writes the code and unit tests, and creates a commit after each step of the plan.
7. __Agent__ merges all new changes from the develop branch into the feature branch and resolves simple conflicts.  
   If a conflict affects business logic, the __Engineer__ decides how to resolve it.
8. __Agent__ runs automated checks (linter, type check, tests) and fixes errors.
9. __Engineer__ reads every line of the changes and checks the main scenario in the running application.
   * Small mistakes: return to step #6.
   * The solution is wrong: return to step #2.

### Review

10. __Agent__ creates a Pull Request to the develop branch, describes the changes and adds at least one __Reviewer__.  
    Automated checks start for each Pull Request and must be successful before the review.
11. __Agent reviewer__ checks the changes in a new session and returns a list of findings.
12. __Engineer__ validates each finding and decides which of them should be fixed.
13. __Agent__ fixes only confirmed problems and runs automated checks again. __Engineer__ checks the fixes.
14. __Reviewer__ looks through the code and approves it or leaves comments in the Pull Request.  
    __Reviewer__ pays special attention to things that an agent cannot see:  
    business goals, architecture, history of the project and risks.
15. __Tester__ checks all acceptance criteria and approves the result.  
    __Agent__ can prepare and run automated tests for it.  
    (Steps #14 and #15 can be executed in parallel or reversed.)
16. If edits are necessary, return to step #6.

### Completion

17. __Agent__ merges the feature branch into the develop branch, squashes the commits, and removes the feature branch if:
    * all automated checks are successful,
    * there are no open issues with Critical or High priority,
    * the __Reviewer__ and the __Tester__ have approved the changes.
18. __Agent__ prepares automated end-to-end tests in a separate task. __Tester__ approves their scenarios.

### Limits for agents

These limits should be controlled by repository settings and access rights, not only by instructions.  
An agent must not:

* push changes directly to the develop or main branch,
* rewrite published history or remove other people's branches,
* approve a Pull Request instead of a person,
* turn off checks or change expected results of tests to make them successful.

---

### Rules for review

These rules are the same for people and agents.

* **Compare with standards, not with personal taste.**  
  If the code is clear and follows the rules of the project, it does not need to be changed.
* **Do not check manually what a tool can check.** Use linters, type checks and tests for it.
* **Review independently.** The agent that wrote the code should not review it in the same session.  
  Give the reviewer the task, code, constraints, standards and results of tests,  
  but not the history of generation or the opinion of the author.
* **Show evidence.** Each finding needs a test, a requirement, a measurement or a scenario that reproduces the problem.  
  "No findings" is a normal result of a review.
* **Separate the search for problems from fixing them.** The reviewer describes the problem.  
  The author decides how to fix it, and runs the tests after that.

Each finding should have a type and a priority:

| Type        | Meaning                                                                      |
|-------------|------------------------------------------------------------------------------|
| Issue       | A real problem: an error, a violated requirement, a security or reliability risk |
| Improvement | The code works, but it can be better                                         |
| Code style  | The code does not follow the agreed style                                    |

| Priority | Meaning                                                                |
|----------|------------------------------------------------------------------------|
| Critical | Loss of data, a critical vulnerability or failure of the system        |
| High     | A significant problem with functionality or an important requirement   |
| Medium   | A noticeable problem with a limited effect                             |
| Low      | A minor problem or a suggestion                                        |

### How many reviewers are needed

| Changes                                                     | Review                                                                                                      |
|-------------------------------------------------------------|-------------------------------------------------------------------------------------------------------------|
| Small, for example a correction in documentation            | Automated checks and one reviewer. It can be an agent if the team has agreed on it                          |
| Regular feature                                             | Automated checks, one agent and one person                                                                  |
| Important: authorization, payments, migration of data       | Automated checks, several independent agents and a Senior Engineer                                          |

Choose an agent that is good at finding problems in this area.  
If several models are equally good, use a model from a different family than the model that wrote the code:  
similar models often miss the same mistakes.

Findings of several reviewers are combined, not voted on.  
If only one of them has found a real vulnerability, it still has to be fixed.

---

Read more:  
[How to Make Code Review More Effective in the AI Era](https://github.com/UserBug/software-development-handbook/blob/main/en/articles/code-review-best-practices.md)

Related:  
[Code Guide - Principles - Wise Agent Usage](https://github.com/UserBug/codeGuide/tree/v3/docs/principles/wiseAgentsUsage.md)  
[Code Guide - Git - Recommended workflow for Integration](https://github.com/UserBug/codeGuide/tree/v3/docs/git/recommendedWorkflowForIntegration.md)  
[Code Guide - Rules automation](https://github.com/UserBug/codeGuide/tree/v3/rulesAutomation.md)

---

[Back to Code Guide - Git](https://github.com/UserBug/codeGuide/tree/v3/docs/git)

[Back to Code Guide - Readme](https://github.com/UserBug/codeGuide/tree/v3)

---
Copyright © 2017 - 2027 Stas Kochenkov
