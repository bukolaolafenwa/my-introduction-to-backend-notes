import {Request, Response} from "express";


export const getHome = (req: Request, res: Response) => {
    res.send("Welcome to our school.")
};


export const getAbout = (req: Request, res: Response) => {
    res.send("We provide quality education.")
};

export const getCourse = (req: Request, res: Response) => {
    res.send("We offer HTML, CSS and JavaScript.")
};



// 1. Create the controllers. In `school.controller.ts`, import `Request` and `Response` as types from Express. Define and export `getHome`, `getAbout`, and `getCourses` as arrow functions. Give each function two parameters, `req: Request` and `res: Response`, and use `res.send()` to send the corresponding message.
// `  -------------------------------------------------
//    | Route path | Controller   | Exact response                       |
//    |------------|--------------|--------------------------------------|
//    | `/`        | `getHome`    | `Welcome to our school.`             |
//    | `/about`   | `getAbout`   | `We provide quality education.`      |
//    | `/courses` | `getCourses` | `We offer HTML, CSS and JavaScript.` |
//    -------------------------------------------------