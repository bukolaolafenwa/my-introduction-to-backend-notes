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

| Test                    | Method          | Request body    | Expected result            |
|-------------------------|-----------------|-----------------|-------------------------|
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







====================================================================
ADDITIONAL TASKS: FOR PUT, PATCH AND DELETE
# Level 4 Extension: Update and delete courses

Continue working in your existing **Course API** project. You already have:

- `GET /courses` to view all courses.
- `POST /courses` to create a course.
- A `Course` interface with `id` and `title`.
- A `courses` array and a `nextId` variable.

Add endpoints that allow a client to **replace a course title, update a course title, and delete a course**.

## What you will build

| Method  | Endpoint       | Purpose                             |
|---------|----------------|-------------------------------------|
| `GET`   | `/courses`     | Return all courses                  |
| `POST`  | `/courses`     | Create a course                     |
| `PUT`   | `/courses/:id` | Replace a course’s editable details |
| `PATCH` | `/courses/:id` | Update part of a course             |
| `DELETE`| `/courses/:id` | Delete a course                     |

`:id` is a placeholder for the course ID. For example, `/courses/2` refers to the course with ID `2`.

> The courses are stored in an array in memory. Restarting the server resets the array and `nextId` to their starting values.

---

## Step 1 — Check the existing server

In `src/server.ts`:

1. Keep the server running on port `4000`.
2. Keep `express.json()` after creating the Express app and **before** mounting the router.
3. Keep the router mounted at `/courses`.

You do not need to add another `express.json()` if it is already there.

---

## Step 2 — Create the `replaceCourse` controller

In `src/controllers/course.controller.ts`, create and export an arrow function named `replaceCourse`.

It should handle:
PUT /courses/:id

For this exercise, a course has only one editable field: `title`. The `id` must remain unchanged.

### Requirements

1. Give the function `req: Request` and `res: Response` as parameters.
2. Read the ID from `req.params.id` and convert it to a number.
3. Check that the ID is a **positive whole number**.
4. If the ID is invalid, send status **400** with:
   {
     "message": "Invalid course ID."
   }

   Then use `return` to stop the function.

5. Read `title` from `req.body`. Use `req.body ?? {}` when destructuring.
6. Check that `title` is a string and contains at least one character after trimming.
7. If the title is missing or invalid, send status 400 with:
   {
     "message": "A valid title is required."
   }


   Then stop the function.

8. Find the course whose `id` matches the ID from the URL.
9. If no matching course exists, send status 404 with:
   {
     "message": "Course not found."
   }
   

10. Replace the course’s title with the trimmed title.
11. Return the updated course as JSON with status **200**.

### Example

Request:
PUT /courses/1

JSON body:
{
  "title": "Introduction to HTML"
}


Expected response: 200 OK
{
  "id": 1,
  "title": "Introduction to HTML"
}


---

## Step 3 — Create the `updateCourse` controller

In `src/controllers/course.controller.ts`, create and export an arrow function named `updateCourse`.

It should handle:
PATCH /courses/:id


### Requirements

1. Read and validate the ID using the same rules as `replaceCourse`.
2. Read `title` from the request body.
3. Return status **400** with a useful JSON message if the title is missing, is not a string, or contains only spaces.
4. Find the course with the matching ID.
5. Return status **404** if the course does not exist.
6. Update the course’s title using the trimmed value.
7. Return the updated course as JSON with status 200.
8. Do not change the course’s ID.

### Example

Request:
PATCH /courses/2


JSON body:
{
  "title": "Modern CSS"
}


Expected response: 200 OK
{
  "id": 2,
  "title": "Modern CSS"
}


Note: `PUT` and `PATCH` look very similar in this exercise because `title` is the only editable field. With several editable fields, `PUT` could replace all editable details, while `PATCH` could change only the fields supplied.

---

## Step 4 — Create the `deleteCourse` controller

In `src/controllers/course.controller.ts`, create and export an arrow function named `deleteCourse`.

It should handle:
DELETE /courses/:id


### Requirements

1. Read and convert the ID from `req.params.id`.
2. Return status **400** if the ID is not a positive whole number.
3. Find the position of the matching course in the `courses` array.
4. If no course matches, return status **404** with:
   {
     "message": "Course not found."
   }
   

5. Remove the matching course from the array.
6. Return status 200 with:
   {
     "message": "Course deleted successfully."
   }

7. Do not change `nextId` when a course is deleted.

Hint: `findIndex()` can find the position of an item, and `splice()` can remove an item at a position.

---

## Step 5 — Add the routes

In `src/routes/course.routes.ts`:

1. Keep the existing imports and routes for `getCourses` and `createCourse`.
2. Import `replaceCourse`, `updateCourse`, and `deleteCourse`.
3. Add these routes:

   | Router method     | Path inside router | Controller      |
   |-------------------|--------------------|-----------------|
   | `router.put()`    | `/:id`             | `replaceCourse` |
   | `router.patch()`  | `/:id`             | `updateCourse`  |
   | `router.delete()` | `/:id`             | `deleteCourse`  |

4. Pass each controller function to the route **without calling it**.
5. Keep the router as the default export.

Because the router is mounted at `/courses`, the full delete endpoint is `DELETE /courses/:id`.

---

## Step 6 — Run and test in Postman

Start the application:
npm run dev


Run the following tests **in order on a freshly started server**. For requests with a body, choose **Body → raw → JSON** in Postman.

### Test 1: Check the original courses

Send:
GET http://localhost:4000/courses


Expected: Status 200 and the three original courses.

### Test 2: Create a course

Send:
POST http://localhost:4000/courses

Body:
{
  "title": "TypeScript Basics"
}


Expected: Status **201** and:
{
  "id": 4,
  "title": "TypeScript Basics"
}


### Test 3: Replace a course title

Send:
PUT http://localhost:4000/courses/1

Body:
{
  "title": "Introduction to HTML"
}


Expected: Status 200 and:
{
  "id": 1,
  "title": "Introduction to HTML"
}


### Test 4: Update a course title

Send:
PATCH http://localhost:4000/courses/2


Body:
{
  "title": "Modern CSS"
}


Expected:** Status **200** and:
{
  "id": 2,
  "title": "Modern CSS"
}


### Test 5: Delete a course

Send:
DELETE http://localhost:4000/courses/3


**Expected:** Status **200** and:
{
  "message": "Course deleted successfully."
}


### Test 6: Confirm the changes

Send:
GET http://localhost:4000/courses


**Expected:** Status **200** and:
[
  { "id": 1, "title": "Introduction to HTML" },
  { "id": 2, "title": "Modern CSS" },
  { "id": 4, "title": "TypeScript Basics" }
]


### Test 7: Check error responses

| Request                    | Expected result                        |
|----------------------------|----------------------------------------|
| `PUT /courses/1` with `{}` | 400, because the title is missing |
| `PATCH /courses/2` with `{"title":"   "}` | **400**, because the title is empty after trimming |
| `DELETE /courses/abc` | **400**, because the ID is invalid |
| `DELETE /courses/999` | **404**, because no course has that ID |

### Test 8: Create a course after deletion

Send another `POST /courses` request:
{
  "title": "Express Basics"
}

Expected: Status 201 and:
{
  "id": 5,
  "title": "Express Basics"
}

Deleting course `3` should not change `nextId` or cause an existing ID to be reused.

---

## Check your understanding

1. Why do you convert `req.params.id` to a number?
2. What is the difference between an invalid ID and an ID that does not match a course?
3. What does `findIndex()` return when it cannot find a course?
4. What do the two arguments in `courses.splice(courseIndex, 1)` mean?
5. Why does the new course receive ID `5` after course `3` is deleted?
6. What happens to all your changes when the server restarts?