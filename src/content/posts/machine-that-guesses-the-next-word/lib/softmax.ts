/** Turns raw scores into probabilities. Lower temperature favours the top score. */
export function softmax(scores: number[], temperature: number): number[] {
  const top = Math.max(...scores);
  const weights = scores.map((s) => Math.exp((s - top) / temperature));
  const total = weights.reduce((a, b) => a + b, 0);
  return weights.map((w) => w / total);
}
