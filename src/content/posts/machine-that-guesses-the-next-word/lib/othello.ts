/** The rules of Othello. Squares run from 0 (A1) to 63 (H8), row by row. 1 is black, -1 is white. */
export const START = Array.from({ length: 64 }, (_, i) => (i === 28 || i === 35 ? 1 : i === 27 || i === 36 ? -1 : 0));
export const name = (i: number) => 'ABCDEFGH'[i % 8]! + (Math.floor(i / 8) + 1);

/** The discs that turn over when `who` plays on square `i`. None means the move is not allowed. */
export function flips(board: number[], i: number, who: number): number[] {
  if (board[i]) return [];
  const turned: number[] = [];
  for (const [dx, dy] of [[1, 0], [-1, 0], [0, 1], [0, -1], [1, 1], [1, -1], [-1, 1], [-1, -1]] as const) {
    const line: number[] = [];
    let x = (i % 8) + dx;
    let y = Math.floor(i / 8) + dy;
    while (x >= 0 && x < 8 && y >= 0 && y < 8 && board[y * 8 + x] === -who) {
      line.push(y * 8 + x);
      x += dx;
      y += dy;
    }
    if (line.length && x >= 0 && x < 8 && y >= 0 && y < 8 && board[y * 8 + x] === who) turned.push(...line);
  }
  return turned;
}

export function play(board: number[], i: number, who: number): number[] {
  const next = [...board];
  for (const j of [i, ...flips(board, i, who)]) next[j] = who;
  return next;
}
