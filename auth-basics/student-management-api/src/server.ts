import 'dotenv/config';
import express from 'express';
import { connectDatabase } from './config/database.js';
import homeRoutes from "./routes/homeRoutes.js"


const app = express();

// reading the .env content using process.env
const port = Number(process.env.PORT) || 3000;


app.use(express.json());
app.use("/", homeRoutes);

// app.get("/", (req, res) => {
//     res.send("Classroom Library API is running!")
// });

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
