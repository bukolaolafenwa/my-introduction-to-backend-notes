import { Request, Response } from "express";


export const getHome = (req: Request, res: Response) => {
res.send("Welcome to Lagoon FM, your community radio station.");
};

export const getSchedule = (req: Request, res: Response) => {
res.send("Today's programmes are Morning Gist at 8 AM, Market Stories at 12 PM and Evening Requests at 6 PM.");
};

export const getRequestInfo = (req: Request, res: Response) => {
res.send("Send your song requests during the 6 PM show. ");
};


// 1.⁠ ⁠In ⁠ radio.controller.ts ⁠, import ⁠ Request ⁠ and ⁠ Response ⁠ as types from ⁠ express ⁠. Write and export the three controllers in the table. Give each controller ⁠ req: Request ⁠ and ⁠ res: Response ⁠ as parameters and send its message using ⁠ res.send() ⁠.

//    | Request | Controller | Exact text response |
//    |---|---|---|
//    | ⁠ GET / ⁠ | ⁠ getHome ⁠ | Welcome to Lagoon FM, your community radio station. |
//    | ⁠ GET /schedule ⁠ | ⁠ getSchedule ⁠ | Today's programmes are Morning Gist at 8 AM, Market Stories at 12 PM and Evening Requests at 6 PM. |
//    | ⁠ GET /requests ⁠ | ⁠ getRequestInfo ⁠ | Send your song requests during the 6 PM show. |

