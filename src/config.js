export const CURRENCY = 'usd';
export const LIMIT = 5;

// Disable ANSI colors when output isn't a terminal (e.g. piped to a file).
const USE_COLOR = process.stdout.isTTY && !process.env.NO_COLOR;
const ansi = (code) => (USE_COLOR ? `\x1b[${code}m` : '');

export const COLORS = {
  reset: ansi(0),
  bold: ansi(1),
  dim: ansi(2),
  green: ansi(32),
  red: ansi(31),
};
