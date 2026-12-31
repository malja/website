import { softmax } from './softmax';

export const words = ['lamp', 'sea', 'stairs'];
/** `pull[word][dial]`: how strongly each dial pushes each word, for that sentence. */
export const tasks = [
  { text: 'The keeper lit the', answer: 0, pull: [[2, 0, 2], [-2, -1, -1], [1, 2, -2]] },
  { text: 'The cat watched the', answer: 1, pull: [[2, 0, 0], [2, -1, -2], [-2, 0, 2]] },
];
export const LIMIT = 3;

export const guess = (task: (typeof tasks)[number], dials: number[]) =>
  softmax(task.pull.map((p) => p.reduce((sum, v, j) => sum + v * dials[j]!, 0)), 1);

/** One step of gradient descent: turn every dial a little towards less wrong. */
export function nudge(dials: number[], rate = 0.12): number[] {
  const change = dials.map(() => 0);
  for (const task of tasks) {
    guess(task, dials).forEach((chance, w) => {
      const wrong = chance - (w === task.answer ? 1 : 0);
      task.pull[w]!.forEach((v, j) => (change[j]! += wrong * v));
    });
  }
  return dials.map((d, j) => Math.max(-LIMIT, Math.min(LIMIT, d - rate * change[j]!)));
}
