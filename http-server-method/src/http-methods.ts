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

sendJson(response, 404, { message: "Route not found." });

});

server.listen(4100, () => {
    console.log("Server running at http://localhost:4100");
    
});



// Class Activity — Write Your First HTTP Handler

// In `http-methods.ts`, your server displayed the method and URL of every request. In this activity, you’ll create a new server that checks **both the HTTP method and the path** before deciding what to send back.

// Part 1 — Create the file and course data

// 1. Create a file called `http-methods.ts` inside your `src` folder.
// 2. Import `createServer` from `node:http`. Also import `ServerResponse`. You’ll use it to describe the `response` parameter in your helper function.
// 3. Define a type called `Course` with three properties.

//    | Property   | Type     |
//    |------------|----------|
//    | `id`.      | `number` |
//    | `title`    | `string` |
//    | `duration` | `string` |

// 4. Create a constant called `courses` and give it the type `Course[]`. Add these two course objects. Each row represents one object.

//    | `id` | `title`         | `duration`  |
//    |------|-----------------|-------------|
//    | `1`  | `"HTML Basics"` | `"2 weeks"` |
//    | `2`  | `"CSS Basics"`  | `"3 weeks"` |


//  Part 2 — Write the `sendJson()` helper

// 5. Below the course array, define a function called `sendJson()` with these parameters in this order.

//    | Parameter    | Type             | What it receives                            |
//    |--------------|------------------|----------|
//    | `response`   | `ServerResponse` | The response object for the current request |
//    | `statusCode` | `number`         | The HTTP status code to send |
//    | `data`       | `unknown`        | The value to convert to JSON, such as the course array or an error object |

// 6. Inside `sendJson()`, do these three things in order.

//    - Assign `statusCode` to `response.statusCode`.
//    - Call `response.setHeader()` with `"Content-Type"` as the first argument and `"application/json"` as the second.
//    - Convert `data` to JSON text with `JSON.stringify(data)`. Pass that text to `response.end()` to send it to the client.

// Part 3 — Create the server and handle `GET /courses`

// 7. Call `createServer()` and store the result in a constant called `server`. Give `createServer()` a callback with two parameters named `request` and `response`.
// 8. Inside that callback, store `request.method` in a constant called `method`.
// 9. Create a constant called `path`. Use `request.url?.split("?")[0] ?? ""` to keep the part of the URL before `?`. For example, `/courses?source=postman` gives you the path `/courses`. The `?? ""` supplies an empty string if `request.url` is undefined.

// CREATE THE GET HANDLER
// 10. Write an `if` statement that checks both `method === "GET"` and `path === "/courses"`. Join the checks with `&&`.
// 11. Inside the `if` block, call `sendJson()` with `response`, `200`, and `courses`, in that order. On the next line, write `return` to exit the callback after sending the response.
// 12. Still inside the callback, but **below and outside** the `if` block, call `sendJson()` with `response`, `404`, and `{ message: "Route not found." }`. This is the fallback for requests that fail the `if` check.



// Part 4 — Start the server and test in Postman
// 13. Below `createServer()`, call `server.listen()` on port `4100`. Inside its callback, log `Server running at http://localhost:4100`.
// 14. If your previous demo server is still running, go to its terminal and press **Ctrl+C**. From your project folder, start the new server.
//     npx tsx src/http-methods.ts

// 15. In Postman, select **GET** from the method dropdown, enter the first URL, and click **Send**. Check the **status** and **response body**. Repeat for the other URLs.

//|Method|URL|Expected status|Expected response body|
//     |-------|---|---|---|
//     | `GET` | `http://localhost:4100/courses` | `200 OK` | A JSON array containing HTML Basics and CSS Basics |
//     | `GET` | `http://localhost:4100/courses?source=postman` | `200 OK` | The same JSON array |
//     | `GET` | `http://localhost:4100/unknown` | `404 Not Found` | `{"message":"Route not found."}` |

// Classroom question — Predict what happens with `POST /courses`

// In Postman, enter `http://localhost:4100/courses` and change the method dropdown from GET to POST. Leave the request body empty. Before clicking Send, write down your answers.

// 1. What value will `method` contain? What value will `path` contain?
// 2. Will `method === "GET"` be `true` or `false`? Will `path === "/courses"` be `true` or `false`?
// 3. What will the full condition evaluate to when the two checks are joined with `&&`?
// 4. Which `sendJson()` call will run? What HTTP status code and JSON body do you expect?

// Click Send and compare the result in Postman with your prediction.