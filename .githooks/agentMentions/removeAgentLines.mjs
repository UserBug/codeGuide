import {hasAgentMention} from './hasAgentMention.mjs';

const LINE_BREAK = /\r?\n/u;
// Git ignores everything below this line (it is added by "git commit --verbose").
const SCISSORS_LINE = /^. -+ >8 -+$/u;
const CREDIT_LINE = /^\W*(?:[a-z]+(?:-[a-z]+)+:|(?:generated|created|written|made) (?:with|by)\b)/iu;

/**
 * Removes every line that mentions a code agent.
 * The title is removed only when it is a credit line itself, otherwise
 * a random line of the description would silently become the new title.
 *
 * @param {string} message
 * @returns {{cleanedMessage: string, removedCount: number, isAgentInTitle: boolean}}
 */
export const removeAgentLines = (message) => {
    const allLines = message.split(LINE_BREAK);
    const scissorsIndex = allLines.findIndex((line) => SCISSORS_LINE.test(line));
    const lines = scissorsIndex === -1 ? allLines : allLines.slice(0, scissorsIndex);
    const titleIndex = lines.findIndex((line) => line.trim() !== '');
    const title = lines[titleIndex] ?? '';
    const isAgentInTitle = hasAgentMention(title) && !CREDIT_LINE.test(title);
    const keptLines = lines.filter((line, index) => (
        !hasAgentMention(line) || (index === titleIndex && isAgentInTitle)
    ));

    return {
        cleanedMessage: `${keptLines.join('\n').trim()}\n`,
        removedCount: lines.length - keptLines.length,
        isAgentInTitle,
    };
};
