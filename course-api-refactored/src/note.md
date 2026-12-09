## Level 4 Extension — Create a Course Using the Request Body

Continue in your existing Express and TypeScript `course-api` project**. You already have `GET /courses`, which returns three courses. Add `POST /courses` so a client can send a course title as JSON and receive the newly created course.

The client sends only the `title`. Your server assigns the `id`, adds the course to the existing `courses` array, and returns it. After creating a course, `GET /courses` should include the new record.

### Step 1 — Enable JSON request bodies

In `src/server.ts`:

1. Keep the server running on port `4000`.
2. Add `app.use(express.json())` after creating the Express app and **before** `app.use("/courses", courseRoutes)`.
3. Keep the router mounted at `/courses`. The JSON middleware makes the incoming JSON available to your controller through `req.body`.

### Step 2 — Create the `createCourse` controller

In `src/controllers/course.controller.ts`:

1. Keep the `Course` interface with `id: number` and `title: string`. Keep the three existing records in the `courses` array and the `getCourses` controller.
2. Below the `courses` array, declare a variable called `nextId` using `let`. Set its initial value to `4` because the existing courses use IDs `1`, `2`, and `3`.
3. Create and export an arrow function called `createCourse`. Give it `req: Request` and `res: Response` as parameters. Reuse your existing type imports from `express`.
4. Inside `createCourse`, read `title` from `req.body`. Use `req.body ?? {}` when destructuring so your validation can still run if the body is missing.
5. Check whether `title` is missing, is a value other than a string, or is empty after trimming. Check its type before calling `.trim()`. If the title is invalid, send **`400 Bad Request`** with the JSON below, then use `return` to exit the controller.
   {
     "message": "A valid title is required."
   }
   

6. For a valid title, create an object called `newCourse` and give it the type `Course`. Set its `id` to the current value of `nextId` and its `title` to the trimmed title.
7. Add `newCourse` to the `courses` array and increase `nextId` by `1`.
8. Send **`201 Created`** and return the `newCourse` object as JSON.

### Step 3 — Connect the POST route to the controller

In `src/routes/course.routes.ts`:

1. Import `createCourse` alongside `getCourses` from `../controllers/course.controller.js`.
2. Keep `router.get("/", getCourses)`.
3. Use `router.post()` to connect `/` to `createCourse`. Pass `createCourse` as the second argument without calling it.
4. Keep the default export of `router`. Since `server.ts` mounts the router at `/courses`, the full endpoint is **`POST /courses`.

### Step 4 — Run and test in Postman

Run `npm run dev` from the `course-api` folder. Use `http://localhost:4000/courses` for every test. For each POST request, select **Body → raw → JSON**.

| Test                    | Method          | Request body    | Expected result                                  |
|-------------------------|-----------------|-----------------|--------------------------------------------------|
| Check the starting data | `GET` | — | `200 OK` and the three original courses |
| Create a course | `POST` | `{"title":"TypeScript Basics"}` | `201 Created` and `{"id":4,"title":"TypeScript Basics"}` |
| Confirm the course was added | `GET` | — | `200 OK` and four courses, including `TypeScript Basics` |
| Send a missing title | `POST` | `{}` | `400 Bad Request` and `{"message":"A valid title is required."}` |
| Send a numeric title | `POST` | `{"title":123}` | `400 Bad Request` and `{"message":"A valid title is required."}` |
| Send a title made of spaces | `POST` | `{"title":"   "}` | `400 Bad Request` and `{"message":"A valid title is required."}` |
| Create another course | `POST` | `{"title":"Express Basics"}` | `201 Created` and `{"id":5,"title":"Express Basics"}` |

Run the tests in order on a freshly started server. The array is stored in memory, so restarting the server resets it to the original three records.

### Check your understanding

1. Which line in `server.ts` makes the JSON body available through `req.body`?
2. Why do both routes use `/` inside the router even though you test `/courses` in Postman?
3. Why do you check the type of `title` before calling `.trim()`?
4. Why does `createCourse` use `return` after sending the `400` response?
5. Why does `Express Basics` receive ID `5` even though you sent three invalid POST requests before creating it?