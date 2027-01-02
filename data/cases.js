import { chapter1 } from "@/data/chapter1";
import { chapter2 } from "@/data/chapter2";

// Add new playable chapters here
const cases = {
  1: chapter1,
  2: chapter2,
};

export function getCase(number) {
  return cases[number];
}

// Only the safe details, for the clue form. No answers here.
export function getCaseList() {
  return Object.entries(cases).map(([number, story]) => ({
    number: Number(number),
    title: story.title,
    scenes: story.scenes.map(({ key, name, image }) => ({ key, name, image })),
  }));
}
