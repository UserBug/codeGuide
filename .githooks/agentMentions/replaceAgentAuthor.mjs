/**
 * Called by the "post-commit" hook.
 * Git fixes the author before any hook starts, so the author can be replaced only after the commit:
 * when the author or the committer is a code agent, the new commit is amended with
 * "user.name" and "user.email" from the Git settings.
 */
import {execFileSync} from 'node:child_process';
import {existsSync} from 'node:fs';

import {checkHasAgentMention} from './checkHasAgentMention.mjs';
import {hookLogger} from './hookLogger.mjs';

const IN_PROGRESS_MARKERS = ['rebase-merge', 'rebase-apply', 'CHERRY_PICK_HEAD', 'REVERT_HEAD'];

const runGit = ({gitArguments, env = process.env}) => (
  execFileSync('git', gitArguments, {encoding: 'utf8', env}).trim()
);

/** Reads the saved settings only, without values from "git -c user.name=...". */
const readSavedSetting = (name) => {
  const {GIT_CONFIG_PARAMETERS, GIT_CONFIG_COUNT, ...env} = process.env;
  return runGit({gitArguments: ['config', '--default', '', '--get', name], env});
};

const checkIsOtherOperationInProgress = () => IN_PROGRESS_MARKERS.some((marker) => (
  existsSync(runGit({gitArguments: ['rev-parse', '--git-path', marker]}))
));

const amendIdentity = ({name, email, isAgentAuthor}) => {
  // "--only" without paths keeps other staged files out of the commit.
  const amendArguments = ['commit', '--amend', '--only', '--no-edit', '--no-verify', '--allow-empty', '--quiet'];
  if (isAgentAuthor) {
    amendArguments.push(`--author=${name} <${email}>`);
  }
  runGit({
    gitArguments: amendArguments,
    env: {...process.env, GIT_COMMITTER_NAME: name, GIT_COMMITTER_EMAIL: email},
  });
};

const replaceAgentAuthor = () => {
  const [author, committer] = runGit({gitArguments: ['log', '-1', '--format=%an <%ae>%n%cn <%ce>']}).split('\n');
  const isAgentAuthor = checkHasAgentMention(author);

  if (isAgentAuthor || checkHasAgentMention(committer)) {
    const name = readSavedSetting('user.name');
    const email = readSavedSetting('user.email');

    if (!name || !email || checkHasAgentMention(`${name} <${email}>`)) {
      hookLogger.warn('Commit author: a code agent is the author, but Git "user.name" and "user.email" do not contain a person.');
    } else if (checkIsOtherOperationInProgress()) {
      hookLogger.warn('Commit author: a code agent is the author. It was not changed, because a rebase, cherry-pick or revert is in progress.');
    } else {
      amendIdentity({name, email, isAgentAuthor});
      hookLogger.log(`Commit author: replaced a code agent with ${name} <${email}>.`);
    }
  }
};

replaceAgentAuthor();
