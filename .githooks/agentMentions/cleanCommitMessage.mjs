/**
 * Called by the "commit-msg" hook with the path of the file that holds the commit message.
 * A message that would become empty is not changed, and the commit is stopped.
 */
import {readFileSync, writeFileSync} from 'node:fs';

import {hookLogger} from './hookLogger.mjs';
import {removeAgentLines} from './removeAgentLines.mjs';

const messageFilePath = process.argv[2];
const {cleanedMessage, removedCount, isAgentInTitle} = removeAgentLines(readFileSync(messageFilePath, 'utf8'));

if (removedCount > 0 && cleanedMessage.trim() === '') {
  hookLogger.error('Commit stopped: the message contains only mentions of a code agent.');
  process.exitCode = 1;
} else if (removedCount > 0) {
  writeFileSync(messageFilePath, cleanedMessage);
  hookLogger.log(`Commit message: removed ${removedCount} line(s) that mention a code agent.`);
}

if (isAgentInTitle) {
  hookLogger.warn('Commit message: the title mentions a code agent. It was not changed, please check it.');
}
