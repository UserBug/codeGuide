/**
 * Names that almost always mean a code agent.
 * File names such as "CLAUDE.md" and ".claude/settings.json" are not mentions of an agent.
 */
const AGENT_NAME = /(?<!\.)\bclaude\b(?!\.md|\.local)|\b(?:anthropic|devin|copilot|codex|chatgpt|windsurf|aider|junie|cursor ?agent|cursor\.com|gemini[ -](?:cli|code[ -]assist)|google-labs-jules|@openai\.com)\b/iu;

/**
 * Names that are also normal words ("cursor: pointer").
 * They count only in a credit line, for example "Made-with: Cursor".
 */
const AGENT_CREDIT = /\b(?:co-authored-by|signed-off-by|assisted-by|(?:generated|created|written|made)[ -](?:with|by))\b.*\b(?:cursor|gemini|jules|openai|gpt)\b/iu;

/**
 * @param {string} text
 * @returns {boolean}
 */
export const checkHasAgentMention = (text) => AGENT_NAME.test(text) || AGENT_CREDIT.test(text);
