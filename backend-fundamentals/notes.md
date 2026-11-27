INTRODUCTION TO BACKEND DEVELOPMENT
Backend development is the work of building the server-side part of a web application. The backend receives requests from a client, such as a web browser, runs the code needed to handle them, and sends back a response. It can also store and retrieve data. In this lesson, you’ll use Node.js and TypeScript to build a simple HTTP server and learn how requests and responses work.


---------
LESSON 1: INTRODUCTION TO NODE.JS AND TYPESCRIPT DEVELOPMENT ENVIRONMENT
Learning objectives:
By the end of this lesson, students should be able to:

- Explain what Node.js is.
- Understand the purpose of Node.js in backend development.
- Understand the relationship between Node.js, JavaScript and TypeScript.
- Explain the purpose of npm.
- Set up a Node.js project with TypeScript.
- Run a simple TypeScript application.


----------------
1. Introduction to Node.js
-
1.1 What is Node.js?

Node.js is an open-source, cross-platform JavaScript runtime environment that allows developers to execute JavaScript outside a web browser.
A runtime environment provides the tools and resources required to execute code.

In frontend development, we usually execute JavaScript in a browser to perform tasks such as:
- Handling button clicks.
- Validating forms.
- Displaying messages.
- Updating webpage content.
- Creating interactive user interfaces.

With Node.js, we can execute JavaScript directly on a computer or server to perform backend operations.

-
1.2 What can we do with Node.js?
Node.js allows developers to:

- Read and write files.
- Create and manage folders.
- Create web servers.
- Build APIs.
- Connect applications to databases.
- Process user registrations.
- Implement authentication and authorisation.
- Send emails.
- Build real-time applications.

For example, when a user registers on a website, Node.js can receive their registration details, validate the information and save it in a database.

-
1.3 JavaScript in the browser and JavaScript in Node.js

-------------------------------------------------------------------------------
| JavaScript in the browser            | JavaScript in Node.js                |
|--------------------------------------|--------------------------------------|
| Executes inside a web browser.       | Executes outside a web browser.      |
| Handles user interactions.           | Handles backend operations.          |
| Can access the DOM.                  | Can access the computer's file system.|
| Updates webpage content.             | Creates servers and APIs.             |
| Can use `document.querySelector()`.  | Can use modules such as `fs` and `http`.|
--------------------------------------------------------------------------------
The JavaScript fundamentals you have already learned, including variables, functions, arrays, objects, conditionals and loops, also apply to Node.js.

-
1.4 How Node.js fits into full-stack development
       FRONTEND                 BACKEND                  DATABASE
        React                   Node.js                   MongoDB
           |                        |                         |
           |------ Request -------->|                         |
           |                        |--- Retrieve/Save Data ->|
           |                        |                         |
           |                        |<----- Return Data ------|
           |<----- Response --------|                         |
           |                        |                         |


How it works
1. Frontend (React): Collects user information and sends a request to the backend.
2. Backend (Node.js): Receives the request, processes it and communicates with the database.
3. Database (MongoDB): Stores, retrieves, updates or deletes the requested data.
4. Backend (Node.js): Processes the database result and sends a response to the frontend.
5. Frontend (React): Receives the response and displays the appropriate information to the user.

----

Consider a course registration application.
1. A student completes a registration form on the frontend.
2. The frontend sends the registration details to the backend.
3. The Node.js backend receives and validates the details.
4. The backend saves the details in a database.
5. The backend sends a registration response to the frontend.

---------------------------------------------------------------
| Technology | Responsibility                                 |
|------------|------------------------------------------------|
| React      | Builds the user interface.                     |
| Node.js    | Runs the backend application.                  |
| Express.js | Simplifies backend server and API development. |
| TypeScript | Adds type checking to JavaScript.              |
| MongoDB    | Stores application data.                       |
---------------------------------------------------------------

-
1.5 Features of Node.js
-------------------------------------------------------------------------------
| Feature           | Simple explanation  |-------------------------------------------------------------------------------|
| Open-source       | Its source code is publicly available.                   |
| Cross-platform    | It works on operating systems such as Windows, macOS and Linux. |
| Asynchronous      | It can perform operations without unnecessarily waiting for other operations to finish. |
| Event-driven      | It can respond to events such as incoming HTTP requests. |
| Built-in modules  | It provides reusable functionality for common operations.|
| Package ecosystem | It supports additional packages installed through npm. |
--------------------------------------------------------------------------------


LESSON 2: INTRODUCTION TO TYPESCRIPT IN BACKEND DEVELOPMENT
2. Introduction to TypeScript in backend development
2.1 What is TypeScript?
TypeScript is a programming language built on JavaScript that adds static type checking and other development features.
It helps developers identify certain coding errors before running their applications.

JavaScript example:
const name = "Dami";
const age = 22;

TypeScript example:
const name: string = "Dami";
const age: number = 22;

TypeScript allows us to specify the expected type of a value.

-----
Why use TypeScript in backend development?
- It helps identify type-related errors.
- It improves code readability.
- It provides better editor suggestions and autocomplete.
- It makes larger applications easier to maintain.
- It helps define the structure of application data.


EXAMPLE:
<!-- interface -->
interface Course {
    id: number;
    title: string;
    duration: string;
}

<!-- course object -->
const course: Course = {
    id: 1,
    title: "Fullstack,
    duration: "4 months"
}




LESSON THREE: SETTING UP A NODE.JS AND TYPESCRIPT DEVELOPMENT ENVIRONMENT
3. Setting up a Node.js and TypeScript development environment

A development environment is the collection of tools and configurations that allow developers to write, run, test and debug applications.

3.1 Required tools
---------------------------------------------------------------------------
| Tool               | Purpose                                            |
|--------------------|----------------------------------------------------|
| Node.js            | Executes JavaScript outside the browser.           |
| npm                | Manages project packages.                          |
| Visual Studio Code | Provides an environment for writing code.          |
| TypeScript         | Provides type checking and compilation.            |
| `@types/node`      | Provides TypeScript definitions for Node.js.       |
| `tsx`              | Runs TypeScript files directly during development. |
| Postman            | Tests HTTP requests when we begin building APIs.   |
---------------------------------------------------------------------------
Node.js and VS Code should already be installed on the computer.

-----
3.2 Check Node.js and npm installations

Open your terminal and run:
node -v

Then run:
npm -v
Both commands should display version numbers.

If Node.js is missing, download the LTS version from the [official Node.js website](https://nodejs.org/en/download).


-----
4. Understanding npm
npm is a package manager used to install, remove and manage packages in Node.js applications.
A package is a collection of reusable code that provides particular functionality.

Examples of packages include:
- `typescript`
- `tsx`
- `express`
- `mongoose`
- `axios`
npm is normally installed alongside Node.js.


-----
5. Create a Node.js and TypeScript project
We will use a folder called `backend-fundamentals` for our backend lessons.

Step 1. Create the project folder
mkdir backend-fundamentals

Step 2. Enter the project folder
cd backend-fundamentals

Step 3. Initialise the Node.js project
npm init -y

This creates a `package.json` file containing default project information.
What is `package.json`?

`package.json` is a configuration file that contains information about a Node.js project, including:
- Project name.
- Project version.
- Installed dependencies.
- Development dependencies.
- Project scripts.
- Module system configuration.

Step 4. Install TypeScript development packages
npm install -D typescript @types/node tsx

--------------------------------------------------------------------------------
| Package       | Purpose                                                      |
|---------------|--------------------------------------------------------------|
| `typescript`  | Checks TypeScript code and compiles it into JavaScript.      |
| `@types/node` | Helps TypeScript recognise Node.js features and their types. |
| `tsx`         | Allows us to execute TypeScript files directly.              |
--------------------------------------------------------------------------------
The `-D` flag is short for `--save-dev`. It records these packages as *development dependencies*.

Step 5. Configure ES module
npm pkg set type=module
This adds the following property to `package.json`:
"type": "module"
It configures our project to use ES module syntax.

ES module stands for ECMAScript module. ECMAScript is the standard that defines JavaScript. A module is a file that can share code with other files using export and use code from other modules using import.

import { createServer } from "node:http";

Read it as “Bring createServer into this file from Node.js’s built-in HTTP module.”

Node.js supports two module systems you’ll see in examples:
Module system     	How you bring in createServer
ES modules (ESM)	import { createServer } from "node:http";
CommonJS (CJS)	    const { createServer } = require("node:http");


For your backend-fundamentals project, change "type": "commonjs" to "type": "module" in package.json to tell Node.js to treat your project’s .js files, including the ones you compile from TypeScript, as ES modules.
Another example:
ts
import * as fs from "node:fs";

Step 6. Create the source folder
mkdir src
The `src` folder will contain our TypeScript source files.

Step 7. Open the project in VS Code

Open the `backend-fundamentals` folder through VS Code.

Alternatively, if the VS Code terminal command is configured, run:
code .

Step 8. Create `tsconfig.json`
There are two ways to create the file.

--Option 1. Generate it automatically
Run the following command in your project terminal after installing TypeScript:
npx tsc --init

--Option 2. Create it manually
Create a file named `tsconfig.json` in the root of your `backend-fundamentals` project, alongside `package.json`.
Add the following configuration:

json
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

RECOMMENDED OPTION: MANUAL CREATION WITH THE JSON PROVIDED.

`tsconfig.json` contains the settings TypeScript uses when checking and compiling our code.
------------------------------------------------------------------------------
| Setting         | Purpose                                                  |
|-----------------|----------------------------------------------------------|
| `target`        | Specifies the JavaScript version to generate.            |
| `module`        | Configures TypeScript to follow Node.js module rules.    |
| `rootDir`       | Specifies the base folder for our source files.          |
| `outDir`        | Specifies where compiled JavaScript files will be saved. |
| `types`         | Includes Node.js type definitions.                       |
| `strict`        | Enables stricter type checking.                          |
| `noEmitOnError` | Prevents new compiled output when TypeScript detects errors.|
| `include`       | Specifies which TypeScript files to include.              |
------------------------------------------------------------------------------
include is saying: “Look in src and all its subfolders for files ending in .ts.”
------
6. Understanding the project structure
After completing the setup, your project should look like this:
backend-mentoring/
├── node_modules/
├── src/
├── package.json
├── package-lock.json
└── tsconfig.json

-------------------------------------------------------------------------------
| File or folder       | Purpose                                                 |
|----------------------|------------------------------------------------------|
| `node_modules/`      | Contains installed packages.                            |
| `src/`               | Contains the TypeScript files we write.               |
| `package.json`       | Contains project information, scripts and dependencies.|
| `package-lock.json`  | Records resolved dependency versions.                   |
| `tsconfig.json`      | Contains TypeScript compiler settings.                  |
-------------------------------------------------------------------------------

------
7. Running your first Node.js and TypeScript application
Example 1. Display a simple message

Create `src/hello.ts`.
console.log("Hello, Node.js!");

Run the file from the project terminal:
npx tsx src/hello.ts

Expected output
Hello, Node.js!

--Understanding the command
----------------------------------------------------------------
| Part            | Meaning                                    |
|-----------------|--------------------------------------------|
| `npx`           | Finds and runs the package command.        |
| `tsx`           | The tool that runs/executes your TypeScript file.|
| `src/hello.ts`  | The file you’re asking `tsx` to run/execute.|
----------------------------------------------------------------

Example 2. Display student information

Create `src/student.ts`.
const studentName: string = "Ada";
const age: number = 25;
const course: string = "Backend Development";

console.log(studentName);
console.log(age);
console.log(course);

Run:
npx tsx src/student.ts

Expected output
Ada
25
Backend Development

Example 3. Run a function using Node.js
Create `src/calculator.ts`.
function add(a: number, b: number): number {
  return a + b;
}

console.log(add(10, 5));

Run:
npx tsx src/calculator.ts

Expected output
15



Calculate a product's total price
Create `src/product.ts`.
- Declare a product name.
- Declare a price of `5000`.
- Declare a quantity of `3`.
- Calculate and display the total price.


9. Preparing for server development
When we reach the HTTP module and begin creating web servers, we will create `src/server.ts` and configure the following scripts:
npm pkg set "scripts.dev=tsx watch src/server.ts" "scripts.build=tsc" "scripts.start=node dist/server.js"
---------------------------------------------------------------------------
| Command         | Purpose                                               |
|-----------------|-------------------------------------------------------|
| `npm run dev`   | Runs the TypeScript server with automatic restarting. |
| `npm run build` | Compiles the TypeScript project into JavaScript.      |
| `npm start`     | Runs the compiled JavaScript server.                  |
---------------------------------------------------------------------------
npm run dev - Runs src/server.ts and restarts the server when you save changes.
npm run build - Compiles the TypeScript files into dist using your tsconfig.json.
npm start - Runs the compiled dist/server.js after a successful build.


--------
What is compiling?
Compiling is the process of converting source code from one programming language or format into another.

In TypeScript, compiling means converting TypeScript code into JavaScript code.

The TypeScript compiler is called `tsc`, which stands for TypeScript Compiler. So, you can run "npx tsc" or npm run build.

Before compilation — TypeScript
`src/calculator.ts`
function add(a: number, b: number): number {
  return a + b;
}

console.log(add(10, 5));

------

After compilation — JavaScript
`dist/calculator.js`
js
function add(a, b) {
  return a + b;
}

console.log(add(10, 5));
 Run the dist file using "node dist/calculator.js"
Notice that the TypeScript compiler removes the type annotations, such as `: number`.


------
How does compilation work?
        TypeScript code (.ts)
                |
        TypeScript compiler (tsc)
                |
        JavaScript code (.js)
                |
        Node.js executes theJavaScript
                |
            Output: 15



------
How to compile a TypeScript project
Run:
npx tsc

The compiler reads your `tsconfig.json` file for instructions on how to compile the project and where to place the generated JavaScript files.

If your `outDir` is configured as `dist`, you can then execute the compiled file using:
node dist/calculator.js


`tsc` versus `tsx`
--------------------------------------------------------------------------------
| Command                     | Purpose                                       |
|-----------|-----------------------------------------------------------------|
| `npx tsc`  | Compiles TypeScript into JavaScript and performs type checking.|
| `node dist/calculator.js` | Executes the compiled JavaScript file. |
| `npx tsx src/calculator.ts` | Transforms and executes the TypeScript file directly, without requiring a separate compilation step. |


npx tsc - to compile - don't run this if you don't want to compile. and if you don't compile, you cannot execute using node...
node dist/calculator.js - to execute. Both together. 

Compilation converts the code, while execution runs the code to produce a result.


For our introductory exercises and built-in module lessons, we will continue running individual files using:
npx tsx src/filename.ts

---
10. Lesson summary
-----------------------------------------------------------------------------
| Concept          | Meaning                                               |
|------------------|-------------------------------------------------------|
| Node.js          | A runtime environment for executing JavaScript outside the browser.|
| TypeScript       | JavaScript with additional type-checking features.  |
| npm              | A package manager for Node.js projects.              |
| `package.json`   | Stores project information, dependencies and scripts.  |
| `tsconfig.json`  | Configures TypeScript checking and compilation.        |
| `src`            | Contains our original source code.                     |
| `tsx`            | Executes TypeScript files directly.                    |
| `tsc`            | Checks and compiles TypeScript code.                   |
-----------------------------------------------------------------------------



LESSON FIVE: PROJECT STRUCTURE FOR SCALABLE BACKEND APPLICATIONS
Project structure for scalable backend applications
-What is a project structure?
A project structure is the way files and folders are organised within an application.

As a backend application grows, it may contain hundreds of files. Organising these files according to their responsibilities makes the application easier to understand, maintain, develop, and expand.


-What is a scalable backend application?
A scalable backend application is an application designed to accommodate growth, including:
- More users.
- More features.
- More requests.
- More data.
- More developers working on the application.

A well-organised project structure supports the growth and maintainability of an application. Handling increased traffic also requires appropriate database, server, and infrastructure decisions.

-Simple backend project structure

For our introductory Node.js lessons, this structure is sufficient:
backend-fundamentals/
├── node_modules/
├── src/
│   ├── write.ts
│   ├── read.ts
│   ├── path-example.ts
│   ├── os-example.ts
│   └── server.ts
├── dist/
├── package.json
├── package-lock.json
└── tsconfig.json

--------------------------------------------------------------------------------
| File or folder      | Responsibility                                      |
|---------------------|---------------------------------------------------- |
| `node_modules/`     | Contains installed packages.                        |
| `src/`              | Contains the original TypeScript source code.       |
| `dist/`             | Contains the compiled JavaScript files.             |
| `server.ts`         | Creates and starts the backend server.              |
| `package.json`      | Contains project information, dependencies, and scripts. |
| `package-lock.json` | Records the resolved versions of installed dependencies.|
| `tsconfig.json`     | Contains TypeScript configuration settings.         |
--------------------------------------------------------------------------------
As we introduce Express.js, databases, authentication, and other backend features, we can expand this structure.

B. Project structure for a growing backend application
Here is an example structure for a Node.js, Express.js, TypeScript, and MongoDB application.
backend-fundamentals/
├── src/
│   ├── config/
│   │   └── database.ts
│   ├── controllers/
│   │   └── course.controller.ts
│   ├── routes/
│   │   └── course.routes.ts
│   ├── models/
│   │   └── course.model.ts
│   ├── services/
│   │   └── course.service.ts
│   ├── middleware/
│   │   └── auth.middleware.ts
│   ├── types/
│   │   └── course.types.ts
│   ├── utils/
│   │   └── formatDate.ts
│   ├── app.ts
│   └── server.ts
├── dist/
├── node_modules/
├── .env
├── .gitignore
├── package.json
├── package-lock.json
└── tsconfig.json

C. Understanding each folder
--------------------------------------------------------------------------------
| Folder         | Responsibility                        | Example           |
|----------------|---------------------------------------|-------------------|
| `config/`      | Contains application configuration.   | Database connection settings. |
| `routes/`      | Defines endpoints and HTTP methods.   | `GET /courses` |
| `controllers/` | Handles requests and sends responses. | Receive a request to retrieve courses. |
| `services/`    | Contains business logic and application operations. | Retrieve or register a course. |
| `models/`      | Defines how data is structured and managed in the database. | Course schema and model.|
| `middleware/`  | Contains functions that run during request processing. | Checking authentication. |
| `types/`       | Contains TypeScript types and interfaces. | `Course` interface. |
| `utils/`       | Contains reusable helper functions.   | Formatting a date. |
--------------------------------------------------------------------------------

Other important files
--------------------------------------------------------------------------------
| File         | Responsibility                                            |
|--------------|-----------------------------------------------------------|
| `app.ts`     | Configures the Express application, middleware, and routes. |
| `server.ts`  | Starts the application on a particular port. |
| `.env`       | Stores environment variables, such as database connection strings and port numbers.|
| `.gitignore` | Specifies files and folders Git should ignore, such as `node_modules` and `.env`. |
--------------------------------------------------------------------------------


D. How the folders work together

Imagine a user wants to retrieve all available courses.

Client (Frontend or Postman)
        |
        | Sends GET /courses
        v
Route (course.routes.ts)
        |
        | Calls the appropriate controller
        v
Controller (course.controller.ts)
        |
        | Requests course data from the service
        v
Service (course.service.ts)
        |
        | Uses the model to retrieve courses
        v
Model (course.model.ts)
        |
        | Queries the database
        v
Database (MongoDB)
        |
        | Returns course records
        v
Model
        |
        v
Service
        |
        v
Controller
        |
        | Sends 200 OK with JSON data
        v
Client (Frontend or Postman)

Each part of the application has a specific responsibility.

Keeping responsibilities in different files and modules is known as separation of concerns. It makes individual features easier to develop, understand, and maintain.

---

3. Practical class exercise. Organising a simple TypeScript application
Before introducing Express or MongoDB, we can practise organising files using ordinary TypeScript.
----
Task 1. Create a simple course management structure

Inside `src`, create the following folders and files:
src/
├── types/
│   └── course.types.ts
├── data/
│   └── courses.ts
├── services/
│   └── course.service.ts
└── main.ts

-Step 1. Define the course interface
// Student Task — Define and Export a Course Interface
// Write a TypeScript interface that describes the information each course should have.
// 1. Create a file named src/course.ts.
// 2. Define an interface named Course with three required properties:
// id, title, and duration
// Export the interface

src/types/course.types.ts
SOLUTION
export interface Course {
  id: number;
  title: string;
  duration: string;
}
This file defines the structure of a course object.

---
-Step 2. Create the course data
// STEP 2: Student Task — Create and Export a Courses Array

// 1. Create a file named `src/data/courses.ts`.
// 2. Use `import type` to import the `Course` interface from `../types/course.types.js`.
// 3. Create and export a constant named `courses`. Give it the type `Course[]` so each item follows the `Course` interface.
// 4. Add these three course objects to the array.

// | `id` | `title` | `duration` |
// |---|---|---|
// | `1` | `"HTML Basics"` | `"2 weeks"` |
// | `2` | `"CSS Basics"` | `"3 weeks"` |
// | `3` | `"Node.js"` | `"4 weeks"` |

src/data/courses.ts`
SOLUTION
import type { Course } from "../types/course.types.js";

export const courses: Course[] = [
    { id: 1, title: "html", duration: "2 weeks" },
    { id: 2, title: "css", duration: "3 weeks" },
    { id: 3, title: "JavaScript", duration: "4 weeks" }
]
This file stores our sample course data.

-Step 3. Create a service
`src/services/course.service.ts`
## Student Task — Create and Export `getCourses()`

1. Create a file named `src/services/course.service.ts`.
2. Import the `courses` array from `../data/courses.js`.
3. Create and export an arrow function named `getCourses`.
4. Give the function no parameters and make it return the entire `courses` array.

SOLUTION
import { courses } from "../data/courses.js";

export const getCourses = () => {
    return courses;
}


-Step 4. Use the service
`src/main.ts`
Student Task — Call `getCourses()` and Display the Result

1. In `src/main.ts`, import `getCourses` from `./services/course.service.js`.
2. Call `getCourses()` inside `console.log()` to display the courses array in the terminal.

SOLUTION
import { getCourses } from "./services/course.service.js";

console.log(getCourses());



-Step 5. Run the application
npx tsx src/main.ts
