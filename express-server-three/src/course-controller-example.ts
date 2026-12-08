import express, { Request, Response } from "express";


const app = express();


const getCourse = (req: Request, res: Response) => {
    res.send("HTML, CSS and JavaScript")
};

app.use("/courses", getCourse);

app.listen(4900, () => {
    console.log("Server is running on http://localhost:4900");
    
});