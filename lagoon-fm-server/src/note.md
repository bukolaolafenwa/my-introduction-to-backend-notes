EXPRESS HOME TASK: 

Complete *Task 1* and *Task 2* as separate Express and TypeScript projects. Each project should have its own ⁠ package.json ⁠ and ⁠ tsconfig.json ⁠.

## Task 1 — Build a Community Radio Server

Build a server for *Lagoon FM* with three ⁠ GET ⁠ routes. Use named controllers and ⁠ res.send() ⁠ to return a text response for each route.

### Project structure

lagoon-fm-server/
├── src/
│   ├── controllers/
│   │   └── radio.controller.ts
│   ├── routes/
│   │   └── radio.routes.ts
│   └── server.ts
├── package.json
└── tsconfig.json


### Instructions

1.⁠ ⁠In ⁠ radio.controller.ts ⁠, import ⁠ Request ⁠ and ⁠ Response ⁠ as types from ⁠ express ⁠. Write and export the three controllers in the table. Give each controller ⁠ req: Request ⁠ and ⁠ res: Response ⁠ as parameters and send its message using ⁠ res.send() ⁠.

   | Request | Controller | Exact text response |
   |---|---|---|
   | ⁠ GET / ⁠ | ⁠ getHome ⁠ | Welcome to Lagoon FM, your community radio station. |
   | ⁠ GET /schedule ⁠ | ⁠ getSchedule ⁠ | Today's programmes are Morning Gist at 8 AM, Market Stories at 12 PM and Evening Requests at 6 PM. |
   | ⁠ GET /requests ⁠ | ⁠ getRequestInfo ⁠ | Send your song requests during the 6 PM show. |

2.⁠ ⁠In ⁠ radio.routes.ts ⁠, create an Express router. Import the three controllers and use ⁠ router.get() ⁠ to connect each path to its controller. Export the router as the default export.
3.⁠ ⁠In ⁠ server.ts ⁠, create the Express app. Import the router, mount it at ⁠ / ⁠ and start the server on port ⁠ 4900 ⁠.
4.⁠ ⁠Test all three routes in your browser or Postman. Confirm that each route returns its exact message.

Check your understanding. Which file connects ⁠ /schedule ⁠ to ⁠ getSchedule ⁠, and which function calls ⁠ res.send() ⁠?
