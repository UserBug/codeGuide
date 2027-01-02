/**
 * The only place that knows how hooks show messages in the terminal.
 * Warnings and errors go to the error stream, so they are visible even when the normal output is hidden.
 */
export const hookLogger = {
  log: (message) => {
    process.stdout.write(`${message}\n`);
  },
  warn: (message) => {
    process.stderr.write(`${message}\n`);
  },
  error: (message) => {
    process.stderr.write(`${message}\n`);
  },
};
