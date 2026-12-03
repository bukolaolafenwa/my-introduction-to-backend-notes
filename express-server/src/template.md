
TEMPLATE:
import express from "express";

const app = express();


app.use(express.json());


app.listen(4800, () => {
    console.log("Server is running on http://localhost:4800");
    
});