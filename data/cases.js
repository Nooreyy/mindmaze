import { chapter1 } from "@/data/chapter1";

// Add new playable chapters here
const cases = {
  1: chapter1,
};

export function getCase(number) {
  return cases[number];
}
