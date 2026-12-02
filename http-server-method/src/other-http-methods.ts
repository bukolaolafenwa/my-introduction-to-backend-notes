import { createServer, ServerResponse } from "node:http";
// import { title } from "node:process";

type Course = {
    id: number;
    title: string;
    duration: string;
}

const courses: Course[] = [
    { id: 1, title: "HTML Basics", duration: "2 weeks" },
    { id: 2, title: "CSS Basics", duration: "3 weeks" }
];

// STEP 1 FOR POST METHOD HANDLER
let nextCourseId = 3;

function sendJson(
    response: ServerResponse,
    statusCode: number,
    data: unknown
) {
    response.statusCode = statusCode;
    response.setHeader("Content-Type", "application/json");
   response.end(JSON.stringify(data));
}

const server = createServer((request, response) => {
    const method = request.method;
    const path = request.url?.split("?")[0] ?? "";

    // GET METHOD HANDLER
if (method === "GET" && path === "/courses") {
    sendJson(response, 200, courses);
    return;
}

    // STEP 2: POST METHOD HANDLER
if (method === "POST" && path === "/courses") {
    const newCourse: Course = {
        id: nextCourseId, title: "Node.js Basics", duration: "4 weeks"
    };

    courses.push(newCourse);
    nextCourseId += 1;

    sendJson(response, 201, newCourse);
    return;
}



// PUT
if (method === "PUT" && path === "/courses/1") {
    const courseIndex = courses.findIndex(course => course.id === 1)

    if (courseIndex === -1) {
        sendJson(response, 404, { message: "Course not found." })
        return;
    }

    const replacement: Course = {
        id: 1,
        title: "HTML Fundamentals",
        duration: "4 weeks"
    };

    courses[courseIndex] = replacement;
    sendJson(response, 200, replacement);
    return;

}



// PATCH
if (method === "PATCH" && path === "/courses/1") {
    const course = courses.find(item => item.id === 1);

    if (!course) {
        sendJson(response, 404, { message: "Course not found." });
        return;
    }

    course.duration = "6 weeks";
    sendJson(response, 200, course);
    return;
}



// DELETE
if (method === "DELETE" && path === "/courses/1") {
  const courseIndex = courses.findIndex(course => course.id === 1);

  if (courseIndex === -1) {
    sendJson(response, 404,  { message: "Course not found." });
    return;
  }

  courses.splice(courseIndex, 1)

  response.statusCode = 204;
  response.end();
  return;
}



sendJson(response, 404, { message: "Route not found." });

});

server.listen(4200, () => {
    console.log("Server running at http://localhost:4200");
    
});

// 4. Add it to the list. Use `.push()` to add `newCourse` to the `courses` array. Then increase `nextCourseId` by `1` so the next course gets a different ID.
// 5. Send the response. Call `sendJson()` with `response`, the status code `201`, and `newCourse`. Add `return` to exit the callback before it reaches the fallback `404`.





// Question 2 — Create a Course with `POST /courses`
// In `src/http-methods.ts`, your `GET /courses` handler returns the course list. Add a `POST /courses` handler that creates a new course using details written in the server code.
// 1. Set the next course ID. Directly below the `courses` array and outside the server callback, declare a variable called `nextCourseId` using `let`. Set it to `3` because the two existing courses have IDs `1` and `2`.
// 2. Match the request. Inside the `createServer()` callback, add an `if` block below the `GET` handler and above the fallback `404` response. Use `&&` to check that `method` is `"POST"` and `path` is `"/courses"`.
// 3. Create the course. Inside the `if` block, declare a constant called `newCourse` with the type `Course`. Give it these values:
//    ----------------------------------------------------
//    | Property   | Value                               |
//    |------------|-------------------------------------|
//    | `id`       | The current value of `nextCourseId` |
//    | `title`    | `"Node.js Basics"`                  |
//    | `duration` | `"4 weeks"`                         |
//    ----------------------------------------------------
// 4. Add it to the list. Use `.push()` to add `newCourse` to the `courses` array. Then increase `nextCourseId` by `1` so the next course gets a different ID.
// 5. Send the response. Call `sendJson()` with `response`, the status code `201`, and `newCourse`. Add `return` to exit the callback before it reaches the fallback `404`.


// Run:
// npx tsx src/http-methods.ts

// Your latest code uses port 4005. If your terminal shows 4000, use that port in the URLs below.
// 2. Send a POST request to create a course
// 1. Open a new request in Postman.
// 2. Select POST from the method dropdown.
// 3. Enter http://localhost:4200/courses.
// 4. The server already has "Node.js Basics" and "4 weeks" written into the handler.
// 5. Click Send.
// On the first POST after starting the server, you should see 201 Created and this response body:
// {
//   "id": 3,
//   "title": "Node.js Basics",
//   "duration": "4 weeks"
// }

// 3. Use GET to confirm the course was added
// Keep the server running. Change the method to GET, keep the same URL, and click Send. You should see 200 OK and a list containing Node.js Basics with ID 3.






// PUT
// Question 3 — Replace a Course with PUT /courses/1
//
// In src/http-methods.ts, your POST handler adds a new course to the list.
// Now write a PUT handler that replaces the title and duration of the
// existing course with ID 1. The course should keep its original ID.
//
// Step 1 — Match the PUT request
// Inside the createServer() callback, find your POST handler.
// After the closing brace of the POST block, add a new if block for PUT.
// Place it above the fallback response that says "Route not found."
// Use && to check that method is "PUT" and path is "/courses/1".
//
// Step 2 — Find the position of course 1 in the array
// Inside the PUT block, call courses.findIndex().
// Give findIndex() an arrow function with one parameter named course.
// In that function, check whether course.id is equal to 1.
// Store the result in a constant named courseIndex.
//
// Remember that an ID identifies a course, while an index gives its
// position in the array. With the original array, course 1 has index 0.
//
// Step 3 — Handle the case where the course is missing
// Still inside the PUT block, write an if statement that checks whether
// courseIndex is -1. This is what findIndex() returns when no item matches.
// Inside that smaller if block:
//   a. Call sendJson() with response, 404, and { message: "Course not found." }.
//   b. Use return to exit the server callback.
// Close this smaller if block before moving on to Step 4.
//
// Step 4 — Create the replacement course object
// Still inside the PUT block, declare a constant named replacement.
// Give it the type Course and assign it an object with these values:
//   id       → 1 (a number)
//   title    → "HTML Fundamentals"
//   duration → "4 weeks"
//
// Use one opening brace after the equals sign, put commas between the
// properties, and close the object with };.
//
// Step 5 — Replace the record at the position you found
// Assign replacement to courses[courseIndex]. This changes the record
// at that position and keeps the array the same length.
//
// Step 6 — Send the updated record
// Call sendJson() with response, 200, and replacement, in that order.
// Then add return so the callback exits before reaching the fallback 404.
// Close the PUT block with one brace. Keep the fallback response inside
// createServer() and keep the closing }); after the fallback.
//
// Test in Postman
// 1. Save the file. Stop the running server with Ctrl+C, then run
//    npx tsx src/http-methods.ts from your project folder.
// 2. Send GET http://localhost:4200/courses. Check that course 1 starts
//    as "HTML Basics" with a duration of "2 weeks".
// 3. Open a new request, select PUT, and enter
//    http://localhost:4200/courses/1.
// 4. In the Body tab, select none. Click Send. The handler uses the
//    fixed values you wrote in Step 4.
// 5. Check for 200 OK and this JSON response:
//
//    {
//      "id": 1,
//      "title": "HTML Fundamentals",
//      "duration": "4 weeks"
//    }
//
// 6. With the same server still running, send GET /courses again.
//    Confirm that course 1 has the new title and duration, course 2
//    still has its original details, and the list still has two courses.
//
// Check your understanding
// 1. Why does findIndex() return 0 for course 1 in the original array?
// 2. What would happen to the array if PUT used courses.push(replacement)?







// PATCH
// QUESTION 4
// Update a Course with PATCH /courses/1 
//
// In src/http-methods.ts, your PUT handler replaces both the title and
// duration of course 1. Now write a PATCH handler that changes only
// its duration to "6 weeks". The course should keep its current title
// and ID.
//
// Step 1 — Match the PATCH request
// Inside the createServer() callback, find your PUT handler.
// After the closing brace of the PUT block, add a new if block.
// Place it above the fallback response that says "Route not found."
// Use && to check that method is "PATCH" and path is "/courses/1".
//
// Step 2 — Find the existing course
// Inside the PATCH block, call courses.find().
// Pass it an arrow function with one parameter named item.
// In that arrow function, check whether item.id is equal to 1.
// Store the result in a constant named course.
//
// find() gives you the course object itself. If no item matches,
// it returns undefined.
//
// Step 3 — Handle the case where the course is missing
// Inside the PATCH block, add a smaller if statement that checks
// !course. In this exercise, that means find() returned undefined.
// Inside that smaller if block:
//   a. Call sendJson() with response, 404, and
//      { message: "Course not found." }.
//   b. Use return to exit the server callback.
// Close the smaller if block before moving on to Step 4.
//
// Step 4 — Change the duration
// Still inside the PATCH block, assign "6 weeks" to course.duration.
// Update that property directly on the object you found in the array.
// Leave course.id and course.title as they are.
//
// Step 5 — Send the updated course
// Call sendJson() with response, 200, and course, in that order.
// Add return so the callback exits before reaching the fallback 404.
// Close the PATCH block. Keep the fallback inside createServer().
//
// Test in Postman
// 1. Save the file. Stop the running server with Ctrl+C, then run
//    npx tsx src/http-methods.ts from your project folder.
// 2. Send PUT http://localhost:4200/courses/1 with an empty body.
//    Confirm that course 1 is now "HTML Fundamentals" for "4 weeks".
// 3. Keep the same server running. Select PATCH and enter
//    http://localhost:4200/courses/1.
// 4. In the Body tab, select none and click Send. The new duration
//    comes from the value you wrote in Step 4.
// 5. Check for 200 OK and this JSON response:
//
//    {
//      "id": 1,
//      "title": "HTML Fundamentals",
//      "duration": "6 weeks"
//    }
//
// 6. Send GET http://localhost:4200/courses. Confirm that course 1
//    still has the title "HTML Fundamentals" and now lasts "6 weeks".
//
// Check your understanding
// 1. Why is the title still "HTML Fundamentals" after PATCH?
// 2. If you restarted the server and sent PATCH before PUT, what title
//    would you expect in the response, and why?





// DELETE
// QUESTION 5
// Question 5 — Remove a Course with DELETE /courses/1
//
// In src/http-methods.ts, add a DELETE handler that removes the course
// with ID 1 from the courses array. Use GET /courses to verify that
// the course is gone.
//
// Step 1 — Match the DELETE request
// Inside the createServer() callback, find your PATCH handler.
// After the closing brace of the PATCH block, add a new if block.
// Place it above the fallback 404 response.
// Use && to check that method is "DELETE" and path is "/courses/1".
//
// Step 2 — Find the course's position in the array
// Inside the DELETE block, call courses.findIndex().
// Pass it an arrow function with one parameter named course.
// In the arrow function, check whether course.id is equal to 1.
// Store the result in a constant called courseIndex.
//
// Remember that 1 is the course's ID. In the original array, that course
// is the first item, so its index is 0.
//
// Step 3 — Handle the case where course 1 is missing
// Inside the DELETE block, add a smaller if statement that checks
// whether courseIndex is -1. That means findIndex() found no match.
// Inside the smaller if block:
//   a. Call sendJson() with response, 404, and
//      { message: "Course not found." }.
//   b. Use return to exit the server callback before removing anything.
// Close the smaller if block before moving on to Step 4.
//
// Step 4 — Remove one course
// Still inside the DELETE block, call courses.splice().
// Pass courseIndex as the first argument to tell splice() where to start.
// Pass 1 as the second argument to tell it to remove exactly one item.
//
// Step 5 — Send the success response
// Set response.statusCode to 204.
// Call response.end() with no arguments because a 204 No Content
// response has an empty body.
// Add return to exit the callback before it reaches the fallback 404.
// Close the DELETE block and keep the fallback inside createServer().

// RUN
// npx tsx src/http-methods.ts

// In Postman, send these four requests in order. For each request, choose the method from the dropdown, enter the URL, and click Send. Keep the server running throughout the test.

// 1. Check that course 1 exists. Select GET and enter `http://localhost:4200/courses`. Expect 200 OK** and confirm that course `1` (`HTML Basics`) appears in the list.

// 2. Delete course 1. Select DELETE and enter `http://localhost:4200/courses/1`. Expect 204 No Content** with an empty response body.

// 3. Verify that course 1 was removed. Select GET and enter `http://localhost:4200/courses`. Expect 200 OK. Confirm that course `1` is gone and course `2` (`CSS Basics`) is still in the list.

// 4. Try deleting course 1 again. Select DELETE and enter `http://localhost:4200/courses/1`. Expect **404 Not Found** with the response `{"message":"Course not found."}`.

