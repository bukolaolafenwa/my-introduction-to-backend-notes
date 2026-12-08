import express, { Request, Response} from "express";


const app = express();

// controller
const getStudents = (req: Request, res: Response) => {
    res.send("Here are all the students.")
};

// route
app.get("/students", getStudents);


app.listen(4900, () => {
    console.log("Server is running on http://localhost:4900");
    
});