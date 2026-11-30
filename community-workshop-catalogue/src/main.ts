// Run the TypeScript project

// In `src/main.ts`, import and call `getWorkshops()`. Use `console.log()` to display the returned array. 

// From the project folder, run the TypeScript entry file:
// npx tsx src/main.ts

// Check that all three workshop objects appear in the terminal.

import { getWorkshops } from "./services/workshop.service.js";

console.log(getWorkshops());
