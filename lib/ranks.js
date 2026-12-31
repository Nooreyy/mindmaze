// Highest rank first
export const ranks = [
  { name: "Master Detective", points: 1800 },
  { name: "Inspector", points: 1000 },
  { name: "Investigator", points: 500 },
  { name: "Rookie Detective", points: 0 },
];

export function getRank(score) {
  return ranks.find((rank) => score >= rank.points).name;
}
