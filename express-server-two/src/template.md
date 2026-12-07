import express from "express";


const app = express();

app.use(express.json());


app.listen(4900, () => {
  console.log("Server is running on http://localhost:4900")
});