import { year9 } from "../assets/school-catchup-year9.js";
import { gcseCatchup } from "../assets/gcse-catchup-data.js";

const teaching = {...year9, ...gcseCatchup};

export function lessonsForTopic(code, foundationOnly = false) {
  return Object.entries(teaching)
    .filter(([, lesson]) => lesson.code === code && !(foundationOnly && /· Higher Tier$/i.test(lesson.title)))
    .map(([id, lesson]) => [id, lesson.title, lesson.year]);
}
