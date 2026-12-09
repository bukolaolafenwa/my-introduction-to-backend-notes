// Build a Course API Using a TypeScript Interface

// Build an Express and TypeScript API that returns three courses as JSON when a client sends `GET /courses`. Define a `Course` interface to describe each record. Keep the controller, router and server setup in separate files, and start the project with `npm run dev`.

// ### Step 1 — Set up the project

// Create a project called `course-api` using the Express and TypeScript setup from class. Make sure `tsx` is installed as a development dependency.

// course-api/
// ├── src/
// │   ├── controllers/
// │   │   └── course.controller.ts
// │   ├── routes/
// │   │   └── course.routes.ts
// │   └── server.ts
// ├── package.json
// └── tsconfig.json


// In `package.json`, add `"dev": "tsx watch src/server.ts"` inside the existing `"scripts"` object.

// ### Step 2 — Define the interface and create the controller

// In `src/controllers/course.controller.ts`:

// 1. Import `Request` and `Response` as types from `express`.
// 2. Define an interface called **`Course`** with two required properties: `id` of type `number` and `title` of type `string`.
// 3. Below the interface, declare an array called `courses` and give it the type **`Course[]`**. Add these records.

//    | `id` | `title` |
//    |---|---|
//    | 1 | HTML Basics |
//    | 2 | CSS Basics |
//    | 3 | JavaScript Basics |

// 4. Define and export an arrow function called `getCourses`. Give it `req: Request` and `res: Response` as parameters.
// 5. Inside `getCourses`, use `res.status(200).json(courses)` to send **`200 OK`** with the array as JSON.

// ### Step 3 — Create the course router

// In `src/routes/course.routes.ts`:

// 1. Import `Router` from `express` and `getCourses` from `../controllers/course.controller.js`.
// 2. Call `Router()` and store the result in a variable called `router`.
// 3. Use `router.get()` to connect `/` to `getCourses`. Pass `getCourses` as the second argument without calling it.
// 4. Export `router` as the default export.

// ### Step 4 — Mount the router and start the server

// In `src/server.ts`:

// 1. Import `express` and import the router as `courseRoutes` from `./routes/course.routes.js`.
// 2. Create the Express app and mount the router at `/courses` using `app.use("/courses", courseRoutes)`.
// 3. Start the server on port `4000` and log `Server is running on port 4000`.

// ### Step 5 — Run and test

// From the `course-api` folder, run:
// npm run dev


// In Postman, send **`GET http://localhost:4000/courses`. Confirm that you receive **`200 OK`** and this JSON array:
// [
//   { "id": 1, "title": "HTML Basics" },
//   { "id": 2, "title": "CSS Basics" },
//   { "id": 3, "title": "JavaScript Basics" }
// ]


// ### Check your understanding

// 1. What does `Course[]` tell TypeScript about each item in the array?
// 2. What error would TypeScript report if you wrote `id: "1"` for the first course?
// 3. Why is the router path `/` when the request URL ends in `/courses`?
// 4. If you changed the router path to `/available`, what URL would you test in Postman?
// 5. Which file connects the GET route to `getCourses`, and which function sends the JSON response?
