## Git hooks - Remove mentions of code agents

These hooks keep code agents (Claude, Devin, Copilot, Codex, Cursor and others) out of the Git history.

* `commit-msg` removes every line of the commit message that mentions an agent.
  If the title mentions an agent, the title stays and you see a warning.
* `post-commit` replaces an agent in the author or committer field
  with `user.name` and `user.email` from your Git settings.

### Setup

Node.js is required. Run this command once after you clone the repository:

```shell
git config core.hooksPath .githooks
```

### Limits

* `git commit --no-verify` skips the cleaning of the message.
* The author is not changed during a rebase, cherry-pick or revert.
* Commits created on the GitHub website do not run these hooks.
* A person whose name is Claude or Devin is treated as an agent.
  The list of names is in `agentMentions/checkHasAgentMention.mjs`.
