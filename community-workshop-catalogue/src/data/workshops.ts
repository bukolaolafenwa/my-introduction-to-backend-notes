// Part 3 — Create the workshop data
// In `src/data/workshops.ts`, import `Workshop` using `import type`. Create and export an array named `workshops` with the type `Workshop[]`.

// Add three workshops of your choice. Give each one a unique ID and include at least one free workshop and one paid workshop.


import type { Workshop } from "../types/workshop.js";

export const workshops: Workshop[] = [
    { id: 1, title: "Fashion Show", venue: "Fashion House", isFree: false },
    { id: 2, title: "Beginner Photography", venue: "Arena Studio", isFree: true },
    { id: 3, title: "Football Training", venue: "Spotify Camp Nou", isFree: false }
];