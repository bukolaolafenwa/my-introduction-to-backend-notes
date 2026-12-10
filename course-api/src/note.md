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







===================================================
ADDITIONAL TASK:
===================================================
## Additional task: Update and delete courses

Extend your existing Course API so a client can replace, partially update, and delete a course.

Continue using the `Course` interface and the `courses` array you created in `course.controller.ts`.

> For this exercise, the array stores data in memory. Changes will be lost when the server restarts, including when `tsx watch` restarts it after a file change.

Your completed API should support:

| Method    | Endpoint       | Purpose           |
|-----------|----------------|-------------------|
| `GET`     | `/courses`     | Return all courses|
| `PUT`     | `/courses/:id` | Replace a course’s editable details |
| `PATCH`   | `/courses/:id` | Update part of a course |
| `DELETE`  | `/courses/:id` | Delete a course   |

In these endpoints, `:id` is a placeholder. For example, `/courses/2` refers to the course with ID `2`.

================================================
Read ID → Check ID → Read title → Check title
    → Find course → Update title → Send response
================================================s
---

### Step 1 — Allow the server to read JSON

In `src/server.ts`, add `express.json()` before mounting the course router.

This allows Express to read JSON sent in the request body for `PUT` and `PATCH` requests.

---

### Step 2 — Add a `PUT` controller

In `src/controllers/course.controller.ts`, create and export an arrow function named `replaceCourse`.

This function will handle:
PUT /courses/:id


For this exercise, `PUT` replaces all editable details of a course. A course has one editable detail: its `title`. The course’s `id` stays the same.

Your function should:

1. Read the ID from `req.params.id`.
2. Convert the ID to a number.
3. Check that the ID is a positive whole number. If it is invalid, return status 400 and:
   {
     "message": "Invalid course ID."
   }
   

4. Read `title` from `req.body`.
5. Check that `title` is a string containing at least one non-space character. If it is missing or invalid, return status 400 and:
   {
     "message": "A valid title is required."
   }

6. Find the course with the matching ID.
7. If no course is found, return status **404** and:
   {
     "message": "Course not found."
   }
   

8. Replace the course’s title with the submitted title, with spaces removed from the beginning and end.
9. Return the updated course as JSON with status 200.

#### Example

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

### Step 3 — Add a `PATCH` controller

In `src/controllers/course.controller.ts`, create and export an arrow function named `updateCourse`.

This function will handle:
PATCH /courses/:id


`PATCH` is used to update **part** of a record. In this simple API, `title` is the only editable property, so the request will look similar to the `PUT` request.

Your function should:

1. Read and validate the ID using the same rules as the `PUT` function.
2. Read `title` from `req.body`.
3. If `title` is missing, is not a string, or contains only spaces, return status **400** with a useful JSON message.
4. Find the course with the matching ID.
5. Return status **404** if the course does not exist.
6. Update the title, removing spaces from its beginning and end.
7. Return the updated course as JSON with status **200**.

#### Example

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


**Note:** Because this course has only one editable field, `PUT` and `PATCH` produce the same visible change here. With more editable fields, `PUT` can replace all editable details, while `PATCH` can change only the supplied fields.

---

### Step 4 — Add a `DELETE` controller

In `src/controllers/course.controller.ts`, create and export an arrow function named `deleteCourse`.

This function will handle:
DELETE /courses/:id


Your function should:

1. Read and validate the ID using the same rules as above.
2. Find the course with the matching ID.
3. If no course exists, return status 404 and:
   {
     "message": "Course not found."
   }

4. Remove the matching course from the `courses` array.
5. Return status 200 and:
   {
     "message": "Course deleted successfully."
   }

Hint: You can use `findIndex()` to locate an item’s position in the array and `splice()` to remove it.

#### Example

Request:
DELETE /courses/3


Expected response: 200 OK
{
  "message": "Course deleted successfully."
}


---

### Step 5 — Add the routes

In `src/routes/course.routes.ts`:

1. Import `replaceCourse`, `updateCourse`, and `deleteCourse` from the controller.
2. Keep your existing `GET /` route.
3. Add these routes:

   | Router method     | Router path | Controller function |
   |-------------------|-------------|---------------------|
   | `router.put()`.   | `/:id`.     | `replaceCourse`     |
   | `router.patch()`  | `/:id`      | `updateCourse`      |
   | `router.delete()` | `/:id`      | `deleteCourse`      |

4. Pass each controller function to its route **without calling it**.
5. Keep the router mounted at `/courses` in `server.ts`.

---

### Step 6 — Run and test
Start the project:
npm run dev


Use Postman to perform these tests in order. Select **Body → raw → JSON** for requests that contain a body.

#### Test 1: View the original courses

Send:
GET http://localhost:4000/courses


Confirm that the response contains the three original courses.

#### Test 2: Replace a course

Send:
PUT http://localhost:4000/courses/1


Body:
{
  "title": "Introduction to HTML"
}


Confirm that the response has status **200** and the new title.

#### Test 3: Partially update a course

Send:
PATCH http://localhost:4000/courses/2


Body:
{
  "title": "Modern CSS"
}


Confirm that the response has status **200** and the new title.

#### Test 4: Delete a course

Send:
DELETE http://localhost:4000/courses/3

Confirm that the response has status **200** and the success message.

#### Test 5: Check your changes

Send `GET /courses` again. The response should contain the two updated courses, and course `3` should no longer appear.

#### Test 6: Check errors

- Send `PUT /courses/1` with an empty body `{}`. Expect **400**.
- Send `PATCH /courses/abc` with a valid title. Expect **400**.
- Send `DELETE /courses/999`. Expect **404**.

---

### Check your understanding

1. Why is `express.json()` needed for the `PUT` and `PATCH` requests?
2. Why must you convert `req.params.id` before comparing it with a course’s numeric `id`?
3. What is the intended difference between `PUT` and `PATCH`?
4. Why does this particular API show little difference between `PUT` and `PATCH`?
5. What happens to your changes when the server restarts, and why?




SOLUTION:
