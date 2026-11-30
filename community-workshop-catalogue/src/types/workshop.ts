// Define the workshop interface
// In `src/types/workshop.ts`, create and export an interface named `Workshop`.
// ------------------------
// | Property | Type      |
// |----------|-----------|
// | `id`     | `number`  |
// | `title`  | `string`  |
// | `venue`  | `string`  |
// | `isFree` | `boolean` |
// ------------------------

export interface Workshop {
    id: number;
    title: string;
    venue: string;
    isFree: boolean;
}