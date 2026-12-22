import { COLORS } from './config.js';
import { formatChange, formatPrice } from './format.js';

// Each column's cell() returns the text to show and, optionally, its color.
const COLUMNS = [
  { header: '#', align: 'right', cell: (coin) => ({ text: String(coin.rank ?? '-') }) },
  { header: 'Name', align: 'left', cell: (coin) => ({ text: coin.name }) },
  { header: 'Price', align: 'right', cell: (coin) => ({ text: formatPrice(coin.price) }) },
  { header: '24h Change', align: 'right', cell: (coin) => formatChange(coin.change24h) },
];

function pad(text, width, align) {
  return align === 'right' ? text.padStart(width) : text.padEnd(width);
}

// Pad before coloring, so color codes don't count toward the column width.
function renderCell({ text, color }, width, align) {
  const padded = pad(text, width, align);
  return color === undefined ? ` ${padded} ` : ` ${color}${padded}${COLORS.reset} `;
}

function renderTable(coins) {
  const headers = COLUMNS.map(({ header }) => ({ text: header, color: COLORS.bold }));
  const rows = coins.map((coin) => COLUMNS.map((column) => column.cell(coin)));
  const widths = COLUMNS.map((_, i) =>
    Math.max(...[headers, ...rows].map((row) => row[i].text.length))
  );

  const border = (left, mid, right) =>
    left + widths.map((width) => '─'.repeat(width + 2)).join(mid) + right;
  const renderRow = (cells) =>
    `│${cells.map((cell, i) => renderCell(cell, widths[i], COLUMNS[i].align)).join('│')}│`;

  return [
    border('┌', '┬', '┐'),
    renderRow(headers),
    border('├', '┼', '┤'),
    ...rows.map(renderRow),
    border('└', '┴', '┘'),
  ].join('\n');
}

export function printTable(coins) {
  console.log(renderTable(coins));
}
