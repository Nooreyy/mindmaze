// Best possible score is 1000
export function calculateScore(progress, minutes) {
  let score = 500;

  score += Math.min(progress.foundClues.length, 10) * 30;
  score += Math.min(progress.solvedPuzzles.length, 2) * 100;

  score -= progress.hintsUsed.length * 50;
  score -= progress.wrongGuesses * 100;

  // After 20 minutes, lose 10 points a minute (but never more than 200)
  const lateMinutes = Math.max(0, minutes - 20);
  score -= Math.min(lateMinutes * 10, 200);

  return Math.max(score, 100);
}
