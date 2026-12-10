MVC stands for Model–View–Controller. This exercise focuses on the API. A frontend page that displays the student list would be the view. In class, you can inspect the API’s JSON response in Postman.

| Part            | Job in the Student API       |
|-----------------|------------------------------|
| Model           | Stores the student records and provides a function that returns them. |
| Controller      | Calls the model and sends the student records as an HTTP response.    |
| Router          | Matches the HTTP method and path to the controller.                   |
| Entry point.    | Creates the Express app, connects the router, and starts the server.  |



===========================
## Student Task — Refactor the Course API into MVC

Continue in your existing Express and TypeScript `course-api` project. Move the `Course` interface, the `courses` array, and the ID counter out of the controller and into a model. Update the controllers to call the model when they need to read or create a course.

This API sends JSON directly from the controllers, so you only need the model, controllers, routes, and server setup for this exercise.

| File                         | Responsibility                                         |
|------------------------------|--------------------------------------------------------|
| `src/models/course.model.ts` | Stores course records and assigns IDs to new courses |
| `src/controllers/course.controller.ts` | Reads the request, validates the title, calls the model, and sends JSON |
| `src/routes/course.routes.ts` | Connects each HTTP method and router path to its controller |
| `src/server.ts` | Enables JSON parsing, mounts the router, and starts the server |

### Step 1 — Create the course model

Create `src/models/course.model.ts`.

1. Move the `Course` interface into this file. Keep the two required properties `id: number` and `title: string`.
2. Move the `courses` array into this file and keep its type as `Course[]`. Start with these three records.

   |`id`| `title`          |
   |---|-------------------|
   | 1 | HTML Basics       |
   | 2 | CSS Basics        |
   | 3 | JavaScript Basics |

3. Move `nextId` into this file and set its starting value to `4`.
4. Create and export a function called `findAllCourses`. Give it no parameters and set its return type to `Course[]`. Return the `courses` array.
5. Create and export a function called `addCourse`. Give it one parameter, `title: string`, and set its return type to `Course`. Inside the function:
   - Create a `newCourse` object using the current `nextId` and the `title` passed to the function.
   - Add `newCourse` to the `courses` array.
   - Increase `nextId` by `1`.
   - Return `newCourse`.

### Step 2 — Update the course controllers

In `src/controllers/course.controller.ts`, keep the `Request` and `Response` type imports from `express`. Import `findAllCourses` and `addCourse` from `../models/course.model.js`.

Update `getCourses`

1. Call `findAllCourses()` and store the returned array in a variable.
2. Send the array as JSON with **`200 OK`**.


Update `createCourse`
1. Read the `title` property from the JSON request body using `const { title } = req.body ?? {}`.
2. Check whether `title` is a string and whether it contains any characters after trimming. Check the type before calling `.trim()`.
3. If the title is missing, is of the wrong type, or contains only spaces, send **`400 Bad Request`** with `{"message":"A valid title is required."}`. Use `return` to exit the controller.
4. Pass the trimmed title to `addCourse` and store the returned record in a variable called `newCourse`.
5. Send `newCourse` as JSON with **`201 Created`**.

### Step 3 — Confirm the routes and server setup

1. In `src/routes/course.routes.ts`, confirm that `router.get("/", getCourses)` handles GET requests and `router.post("/", createCourse)` handles POST requests.
2. In `src/server.ts`, register `app.use(express.json())` **before** `app.use("/courses", courseRoutes)`.
3. Keep the server on port `4000`. Run `npm run dev` from the `course-api` folder.

### Step 4 — Test in Postman

Use `http://localhost:4000/courses` for every request. For each POST request, select **Body → raw → JSON**. Run the tests in order on a freshly started server.

| Test                      | Method          | Request body             | Expected result           |
|---------------------------|-----------------|--------------------------|---------------------------|
| Read the original courses | `GET` | — | `200 OK` with the original three records |
| Create a course and trim its title | `POST` | `{"title":"  TypeScript Basics  "}` | `201 Created` with `{"id":4,"title":"TypeScript Basics"}` |
| Submit a missing title | `POST` | `{}` | `400 Bad Request` with `{"message":"A valid title is required."}` |
| Submit a numeric title | `POST` | `{"title":123}` | `400 Bad Request` with the same message |
| Submit a title containing only spaces | `POST` | `{"title":"   "}` | `400 Bad Request` with the same message |
| Create another course | `POST` | `{"title":"Express Basics"}` | `201 Created` with `{"id":5,"title":"Express Basics"}` |
| Confirm both courses were added | `GET` | — | `200 OK` with five courses |


### Check your understanding
1. Which file owns the `courses` array and decides the ID of the next course?
2. Which function reads `req.body`, and which function adds the course to the array?
3. Why does `createCourse` validate the title before calling `addCourse`?
4. Why does `Express Basics` receive ID `5` after three invalid POST requests?
5. When you send `GET /courses`, identify the router, controller function, and model function that handle the request in order.
