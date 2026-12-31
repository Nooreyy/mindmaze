// Each achievement checks the solved cases of a player
const achievements = [
  {
    name: "First Case",
    text: "Solve your first case",
    check: (solved) => solved.length > 0,
  },
  {
    name: "Sharp Mind",
    text: "Solve a case without hints",
    check: (solved) => solved.some((item) => item.hintsUsed.length === 0),
  },
  {
    name: "Perfect Accusation",
    text: "Solve a case with no wrong guess",
    check: (solved) => solved.some((item) => item.wrongGuesses === 0),
  },
];

export function getAchievements(solved) {
  return achievements.map(({ name, text, check }) => ({
    name,
    text,
    earned: check(solved),
  }));
}
