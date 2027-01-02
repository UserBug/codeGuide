## Workflows - Review workflow

This workflow describes how to check a Pull Request before it is merged.  
Agents help to find problems, but a person makes the final decision.  
A review by an agent does not replace a review by a person:  
the __Engineer__ validates each finding of an agent, and the __Reviewer__ gives the final approval.  
Roles are the same as in the [Feature workflow](https://github.com/UserBug/codeGuide/tree/v3/docs/workflows/featureWorkflow.md).

### Steps

1. __Engineer__ makes sure that the Pull Request is ready for review:
   * the __Engineer__ has reviewed the solution design and
     [key quality attributes](https://github.com/UserBug/codeGuide/tree/v3/docs/principles/wiseAgentsUsage.md#keep-eyes-on-the-road-review-of-the-solution-design):
     security, maintainability, scalability,
   * the description explains the changes,
   * all automated checks are successful.
2. __Agent reviewer__ checks the changes in a new session and returns a list of findings.  
   These findings are suggestions with evidence, not decisions.
3. __Engineer__ validates each finding and decides which of them should be fixed.
4. __Agent__ fixes only confirmed problems and runs automated checks again. __Engineer__ checks the fixes.
5. __Reviewer__ looks through the code and approves it or leaves comments in the Pull Request.  
   __Reviewer__ pays special attention to things that an agent cannot see:  
   business goals, architecture, history of the project and risks.
6. If the __Reviewer__ has left comments, return to step #3.

The review is completed when the __Reviewer__ has approved the changes  
and there are no open issues with Critical or High priority.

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

| Changes                                               | Review                                                                                                                            |
|-------------------------------------------------------|-----------------------------------------------------------------------------------------------------------------------------------|
| Small, for example a correction in documentation      | Automated checks and one reviewer. It can be an agent if the team has agreed on it. The __Engineer__ still validates its findings |
| Regular feature                                       | Automated checks, one agent and one person                                                                                        |
| Important: authorization, payments, migration of data | Automated checks, several independent agents and a Senior Engineer                                                                |

Choose an agent that is good at finding problems in this area.  
If several models are equally good, use a model from a different family than the model that wrote the code:  
similar models often miss the same mistakes.

Findings of several reviewers are combined, not voted on.  
If only one of them has found a real vulnerability, it still has to be fixed.

---

Read more:  
[How to Make Code Review More Effective in the AI Era](https://github.com/UserBug/software-development-handbook/blob/main/en/articles/code-review-best-practices.md)

Related:  
[Code Guide - Workflows - Feature workflow](https://github.com/UserBug/codeGuide/tree/v3/docs/workflows/featureWorkflow.md)  
[Code Guide - Principles - Wise Agent Usage](https://github.com/UserBug/codeGuide/tree/v3/docs/principles/wiseAgentsUsage.md)  
[Code Guide - Standards automation - Rules automation](https://github.com/UserBug/codeGuide/tree/v3/docs/standardsAutomation/rulesAutomation.md)

---

[Back to Code Guide - Workflows](https://github.com/UserBug/codeGuide/tree/v3/docs/workflows)

[Back to Code Guide - Readme](https://github.com/UserBug/codeGuide/tree/v3)

---
Copyright © 2017 - 2027 Stas Kochenkov
