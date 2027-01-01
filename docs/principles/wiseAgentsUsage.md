## Principles - Wise Agent Usage

The use of code agents and generative AI tools is fully encouraged.  
They bring real, measurable benefits to engineer productivity, and every Engineer can take advantage of them.  
But a code agent is only a tool: all decisions and the final result remain the responsibility of the Engineer.

* [Benefits of code agents](#benefits-of-code-agents)
* [Code agents are tools, not decision makers](#code-agents-are-tools-not-decision-makers)
* [The rule: hands must always be on the wheel](#the-rule-hands-must-always-be-on-the-wheel)

---

## Benefits of code agents

### Fast search and access to context

Code agents are excellent tools for exploring project context and conducting research within the codebase.  
AI chat platforms can quickly find information from documentation, troubleshooting guides, and past solutions.  
This significantly reduces the investigation and research phase of development.

### Suggestions about common solutions

Large Language Models have been trained on enormous amounts of publicly available code and documentation.  
They can quickly suggest typical, well-established solutions for commonly known tasks:

* standard API integrations,
* popular design pattern implementations,
* routine data transformations,
* widely used UI components.

When a task follows a well-known pattern, a code agent can generate a solid starting point in seconds.  
Instead of writing boilerplate from scratch, the Engineer can get a ready draft  
and focus on adapting it to the specific project context, conventions, and requirements.

### Powerful text transformation

Code agents can take a combination of system instructions, project context, and an engineer's message  
and transform them into working code with remarkable speed.  
This dramatically reduces the time spent on routine code writing and repetitive tasks.

---

## Code agents are tools, not decision makers

Despite their impressive capabilities, it is critical to understand what code agents actually are.

Large Language Models are text generation tools built on statistical prediction.  
They are trained on large amounts of data and produce outputs based on patterns found in that data.  
In simpler terms, a Large Language Model is a very sophisticated algorithm.  
It has no consciousness, no understanding, and no ability to reflect on its own output.

This has several important consequences for how they should be used.

### No critical thinking

Large Language Models do not think critically.  
They cannot truly evaluate whether a solution is good or bad, whether it fits the project architecture,  
or whether it will cause problems in the future.  
They generate text that looks plausible based on patterns,  
but they do not understand the meaning or consequences of what they produce.

A human Engineer can assess a solution against business requirements, system constraints,  
team agreements, and long-term maintainability. A Large Language Model cannot do any of this.  
It can only produce output that statistically resembles good code, which is not the same as being good code.

### Lower quality in uncommon scenarios

Large Language Models perform best on standard, common, template-like tasks:  
the kind of code that appeared most frequently in their training data.  
The more unique, complex, or domain-specific the expected result is,  
the more likely the model is to produce incorrect, inconsistent, or entirely fabricated output
(often called "hallucinations").

For straightforward boilerplate code, AI assistance can be highly reliable.  
For complex architectural decisions, unusual edge cases, or domain-specific logic,
the output requires a much more careful review.

### The context fog

Code agents cannot fully gather the complete context needed for proper development.  
They do not have reliable access to:

* The product and technical long-term vision.
* The code quality standards and conventions of the company.
* The detailed requirements for the current feature.
* The agreed technical design for the current feature.
* The decisions the team has already made regarding the current feature.

The Engineer is responsible for providing and prioritizing the right context for the code agent.  
Without proper context, the agent will generate solutions that may look correct in isolation  
but do not fit the bigger picture.

Short instructions with code standards for agents: [AGENTS.md](https://github.com/UserBug/codeGuide/tree/v3/docs/AGENTS.md)

---

## The rule: hands must always be on the wheel

Since code agents are tools and not actors, they cannot make any decisions in the development process.  
All information and code they provide must be verified and validated by the Engineer.

Think of a code agent as a very fast but unreliable assistant.  
The Engineer can ask it to draft something, but must always check the result, correct mistakes,
and make the final call.  
The moment the Engineer stops paying attention is the moment problems enter the codebase.

**Work on one task:** most of the steps are done by the Engineer, and the agent is only one of them.  
If the result is not good enough, return to the research and repeat the cycle.

![Incorrect: task, run AI agent, publish result. Correct: task, review task, research, collect context, make decisions, prepare structured prompt, run AI agent, review result, publish result. After the review it is possible to return to the research.](./images/agentWorkflow.png)

**Work of the whole team:** the output of an agent should not go directly to the next agent.  
After each step, it is reviewed by the person responsible for this area.

![Incorrect: from the stakeholder to the application there are only AI steps. Correct: each AI step is followed by a review of the product, designer, architect, engineer or quality assurance specialist.](./images/reviewAfterEachAgentStep.png)

This rule breaks down into three clear responsibilities:

### Determine the destination: specification-driven development

The Engineer must provide the Large Language Model with a clear, prioritized development plan and requirements  
before generating code. Do not simply paste a task description into the agent and accept whatever comes back.

* Break the task into steps.
* Define the expected behavior.
* Specify the constraints.
* Guide the generation process.

The clearer and more detailed the instructions are, the better the output will be.

### Validate the route: critically evaluate proposed solutions

The Engineer must critically review every solution proposed by a code agent and check whether:

* the approach makes sense architecturally,
* it follows the patterns and conventions of the project,
* it actually solves the problem correctly.

Do not assume the output is correct just because it compiles or looks reasonable at first glance.

### Keep eyes on the road: review of the solution design

The Engineer does not have to read every line of generated code.  
The main goal of the review is to check the solution design and the key quality attributes of the architecture:

* **Solution design** - the code matches the agreed technical design, and modules are connected correctly.
* **Security** - access rights, private data and data from outside are handled safely.
* **Maintainability** - the code is easy to understand, change and test.
* **Scalability** - the solution will work with more users and more data.
* **Reliability** - errors and edge cases are handled, and important scenarios are covered by tests.

Code style, naming and types should be checked by tools: linters, type checks and tests.  
Read the code in detail where a mistake is expensive, for example in authorization, payments or migration of data.

Generated code must never be submitted for a Pull Request until its author has checked these aspects.

Related:  
[Code Guide - Exceptions](https://github.com/UserBug/codeGuide/tree/v3/docs/exceptions)  
[Code Guide - Standards automation - Rules automation](https://github.com/UserBug/codeGuide/tree/v3/docs/standardsAutomation/rulesAutomation.md)

---

[Back to Code Guide - Principles](https://github.com/UserBug/codeGuide/tree/v3/docs/principles)

[Back to Code Guide - Readme](https://github.com/UserBug/codeGuide/tree/v3)

---
Copyright © 2017 - 2027 Stas Kochenkov
