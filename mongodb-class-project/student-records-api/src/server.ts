import 'dotenv/config';
import express from 'express';
import { connectDatabase } from './config/database.js';
import bookRoutes from "./routes/bookRoutes.js";

const app = express();

app.use("/books", bookRoutes);

// reading the .env content using process.env
const port = Number(process.env.PORT) || 3900;


app.use(express.json());

app.get("/", (req, res) => {
    res.send("Classroom Library API is running!")
});

// start server function to facilittate connection to mongodb. also caters for validation. Also contains the app listening on the port.
async function startServer(): Promise<void>{
    
   await connectDatabase();
    
    app.listen(port, () => {
        console.log(`Server is running on http://localhost:${port}`);
        
    });
}; 

// call the sartserver function and attach a catch handler.
startServer().catch((error: unknown) => {
    console.error("Could not start the application:", error);
    process.exitCode = 1;
   
});