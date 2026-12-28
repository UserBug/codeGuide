# Code Guide
This guide contains a set of guidelines for engineers.  
The purpose of which is to identify common patterns of bad coding  
and suggest a better approach.

### v3

* [Principles](https://github.com/UserBug/codeGuide/tree/v3/docs/principles)
* [Naming convention](https://github.com/UserBug/codeGuide/tree/v3/docs/namingConvention)
* [Files](https://github.com/UserBug/codeGuide/tree/v3/docs/files)
* [JavaScript](https://github.com/UserBug/codeGuide/tree/v3/docs/javaScript)
* [Async](https://github.com/UserBug/codeGuide/tree/v3/docs/async)
* [Split Code](https://github.com/UserBug/codeGuide/tree/v3/docs/splitCode)
* [React](https://github.com/UserBug/codeGuide/tree/v3/docs/react)
* [React Component testing](https://github.com/UserBug/codeGuide/tree/v3/docs/reactComponentTesting)
* [Styles](https://github.com/UserBug/codeGuide/tree/v3/docs/styles)
* [Git](https://github.com/UserBug/codeGuide/tree/v3/docs/git)
* [Exceptions](https://github.com/UserBug/codeGuide/tree/v3/docs/exceptions)
* [Examples](https://github.com/UserBug/codeGuide/tree/v3/examples)

### Who can use these rules
If you work with AI agents, these rules are a deterministic way to control the quality of the code they generate.  
They keep the code clean, clear and understandable to people.  
[AGENTS.md](https://github.com/UserBug/codeGuide/tree/v3/docs/AGENTS.md) guides the agents before they write the code,  
and the ESLint rules give them consistent feedback afterwards.

If you are a junior or middle engineer and want to improve the quality of your code,  
you can apply all of these rules recklessly. This will definitely bring benefit you now  
and help you understand the reasons for their existence and how exactly they improve the application in the process.

If you're an experienced engineer, the rules can give you some new ideas or tools to automate.  
You can improve the described rules yourself by adapting them better to your needs.  

If you manage teams, these rules will help you easily get a unified set of rules for your engineers.  
This unifies the code, makes it more understandable and speeds up development.

### Automation
Most of the rules contain an ESLint configuration, so they can be checked automatically.  
Ready configuration: [eslint.config.mjs](https://github.com/UserBug/codeGuide/tree/v3/eslint.config.mjs)  
Which rules are automated: [Rules automation](https://github.com/UserBug/codeGuide/tree/v3/rulesAutomation.md)  
Other rules can be checked during code review  
or by code agents. Copy the short version of all rules to your project: [AGENTS.md](https://github.com/UserBug/codeGuide/tree/v3/docs/AGENTS.md)

### The spirit of the law is above the letter
Although all rules are written as transparently as possible with clearly defined criteria,  
it is still necessary to first understand their spirit.  
Implementing a rule in your design is much more important than the absolute value specified in it.  
For example, you may consider the limit on the size of a file more than 400 lines to be too harsh,  
but you will definitely agree that its size cannot be infinite and requires a limit.  

### 80/20
As much as we would like to curb chaos and bring structure to everything,  
in real life it is almost impossible to achieve perfection. But we must still strive for it.  
Most likely, due to constantly changing product requirements, limited resources and tight deadlines,  
you will have to make compromises.
But if 80% of your code is clean, you are already successful. ([Pareto principle](https://en.wikipedia.org/wiki/Pareto_principle))  
It is important that the remaining 20% be clearly identifiable   
and the reasons for [exceptions](https://github.com/UserBug/codeGuide/tree/v3/docs/exceptions) to the rules in them documented.  

### Old versions
* [v2 - 2023 - 2026](https://github.com/UserBug/codeGuide/tree/v2)  
* [v1 - 2017 - 2022](https://github.com/UserBug/codeGuide/tree/v1.0.0)  

### Tools
* [ESLint Playground](
  https://eslint.org/play/#eyJ0ZXh0IjoiXG4iLCJvcHRpb25zIjp7InBhcnNlck9wdGlvbnMiOnsiZWNtYVZlcnNpb24iOiJsYXRlc3QiLCJzb3VyY2VUeXBlIjoic2NyaXB0IiwiZWNtYUZlYXR1cmVzIjp7fX0sInJ1bGVzIjp7fSwiZW52Ijp7ImVzNiI6dHJ1ZX19fQ==
)
---
Copyright © 2017 Stanislav Kochenkov 
