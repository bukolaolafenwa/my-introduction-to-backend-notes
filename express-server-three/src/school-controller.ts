import express, { Request, Response } from "express";


const app = express();

const getHome = (req: Request, res: Response) => {
    res.send("Welcome to our school.")
};


const getAbout = (req: Request, res: Response) => {
    res.send("We provide quality education.")
};

const getCourse = (req: Request, res: Response) => {
    res.send("We offer HTML, CSS and JavaScript.")
};


app.get("/", getHome);
app.get("/about", getAbout);
app.get("/courses", getCourse);


app.listen(4900, () => {
    console.log("Server is running on http://localhost:4900");
    
});