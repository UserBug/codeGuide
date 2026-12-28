## Git - Commit message should start with ticket ID

If a commit message contains a ticket ID, the commit is displayed on the page of this ticket in the issue tracking system.  
Most modern editors allow you to do this automatically, or you can add a Git hook:  
[Automatically Prepend a Jira Issue ID to Git Commit](https://gist.github.com/robatron/01b9a1061e1e8b35d270)

Please note: all individual commits will be squashed during the merge,  
so the rest of the commit text is not important. Engineers can choose the text that is convenient for them.  
Example of a commit message: ```[OOR-76] add some component```

[Atlassian - Git Hooks, prepare-commit-msg](https://www.atlassian.com/git/tutorials/git-hooks)  

[Atlassian - Reference work items in your development spaces](https://support.atlassian.com/jira-software-cloud/docs/reference-issues-in-your-development-work/)

Related: [Code Guide - Git - Feature branch name should start with type and ticket ID](https://github.com/UserBug/codeGuide/tree/v3/docs/git/featureBranchNameShouldStartWithTicketId.md)

---

[Back to Code Guide - Git](https://github.com/UserBug/codeGuide/tree/v3/docs/git)

[Back to Code Guide - Readme](https://github.com/UserBug/codeGuide/tree/v3)

---
Copyright © 2017 - 2027 Stas Kochenkov 
