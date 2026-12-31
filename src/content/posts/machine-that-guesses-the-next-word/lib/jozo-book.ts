/** The one book Jozo has read. Every count in the post comes from this text. */
export const BOOK = 'The keeper lit the lamp . The cat watched the sea . The keeper watched the sea . The cat slept by the lamp . The keeper climbed the stairs . The cat climbed the stairs . The keeper fed the cat . The sea was dark . The lamp was bright .'.split(' ');

const same = (a: string | undefined, b: string) => a?.toLowerCase() === b.toLowerCase();

/** Positions in the book just after every place where `context` appears. */
export function placesAfter(context: string[]): number[] {
  return BOOK.map((_, i) => i).filter((i) => i >= context.length && context.every((w, j) => same(BOOK[i - context.length + j], w)));
}

/** What followed `context` in the book, most common first. */
export function followers(context: string[]): [word: string, times: number][] {
  const tally = new Map<string, number>();
  for (const i of placesAfter(context)) {
    const word = BOOK[i]!.toLowerCase();
    tally.set(word, (tally.get(word) ?? 0) + 1);
  }
  return [...tally].sort((a, b) => b[1] - a[1]);
}

export const spoken = (word: string) => (word === '.' ? '(full stop)' : word);
export const sentence = (words: string[]) => words.join(' ').replace(/ \./g, '.').replace(/(^|\. )([a-z])/g, (_, a, b) => a + b.toUpperCase());
