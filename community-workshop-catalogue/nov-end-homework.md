Backend Home Task — Community Workshop Catalogue

Hello class,

Build a small Node.js and TypeScript project that stores information about three community workshops and displays it in the terminal. You will set up the project from scratch, organise your TypeScript files, and compile and run the catalogue as JavaScript.

------
Part 1 — Set up the Node.js and TypeScript project

Open your Introduction to Backend folder in the terminal. Create the project folder "community-workshop-catalogue" and move into it:
mkdir community-workshop-catalogue
cd community-workshop-catalogue

Initialise an npm project:
npm init -y

Install TypeScript, `@types/node`, and `tsx` as development dependencies:
npm install -D typescript @types/node tsx

Configure the project to use ES modules and create the `src` folder:
npm pkg set type=module
mkdir src

Add the three npm scripts to `package.json`:
npm pkg set "scripts.dev=tsx watch src/main.ts" "scripts.build=tsc" "scripts.start=node dist/main.js"

Create `tsconfig.json` using the provided format in your class notes:
{
  "compilerOptions": {
    "target": "ES2022",
    "module": "NodeNext",
    "rootDir": "src",
    "outDir": "dist",
    "types": ["node"],
    "strict": true,
    "noEmitOnError": true
  },
  "include": ["src/**/*.ts"]
}

===
Expected project structure after compilation
community-workshop-catalogue/
├── dist/
│   ├── data/
│   │   └── workshops.js
│   ├── services/
│   │   └── workshop.service.js
│   ├── types/
│   │   └── workshop.js
│   └── main.js
├── src/
│   ├── data/
│   │   └── workshops.ts
│   ├── services/
│   │   └── workshop.service.ts
│   ├── types/
│   │   └── workshop.ts
│   └── main.ts
├── .gitignore
├── package.json
├── package-lock.json
└── tsconfig.json


------
Part 2 — Define the workshop interface
In `src/types/workshop.ts`, create and export an interface named `Workshop`.
------------------------
| Property | Type      |
|----------|-----------|
| `id`     | `number`  |
| `title`  | `string`  |
| `venue`  | `string`  |
| `isFree` | `boolean` |
------------------------

------
Part 3 — Create the workshop data
In `src/data/workshops.ts`, import `Workshop` using `import type`. Create and export an array named `workshops` with the type `Workshop[]`.

Add three workshops of your choice. Give each one a unique ID and include at least one free workshop and one paid workshop.

------
Part 4 — Create a service function
In `src/services/workshop.service.ts`, import the `workshops` array. Create and export an arrow function named `getWorkshops` that takes no arguments and returns the full array.

------
Part 5 — Run the TypeScript project

In `src/main.ts`, import and call `getWorkshops()`. Use `console.log()` to display the returned array.

From the project folder, run the TypeScript entry file:
npx tsx src/main.ts

Check that all three workshop objects appear in the terminal.

-------
Part 6 — Compile and run the JavaScript

Compile the TypeScript files using your project configuration:
npx tsc

Open `dist/` and confirm that the generated JavaScript files are there. Then run the compiled entry file.
node dist/main.js

Check that the JavaScript version displays the same three workshop objects as the TypeScript version. In a short comment in `src/main.ts`, explain what `npx tsc` and `node dist/main.js` each do.

-------
Part 7 — Submit your project

- Add a short comment in `src/main.ts` explaining why the workshop data and the service function are in separate files.
- Create and add `node_modules/` and `dist/` to `.gitignore`.
- Push your source and configuration files to GitHub and share the repository link for review.


TAKE NOTE THAT YOU CAN ALSO USE THE FOLLOWING:
npm run build - to build/compile
npm start - to run the compiled files.
BOTH ARE POPULAR WITH SERVER CREATION.


