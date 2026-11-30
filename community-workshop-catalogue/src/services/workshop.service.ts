// Part 4 — Create a service function
// In `src/services/workshop.service.ts`, import the `workshops` array. Create and export an arrow function named `getWorkshops` that takes no arguments and returns the full array.


import { workshops } from "../data/workshops.js";

export const getWorkshops = () => {
    return workshops;
};