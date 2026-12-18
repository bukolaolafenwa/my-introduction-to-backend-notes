import 'dotenv/config';
import express from 'express';
import { connectDatabase } from './config/database.js';
import authRoutes from './routes/authRoutes.js';
import studentRoutes from './routes/studentRoutes.js';
import adminRoutes from './routes/adminRoutes.js';
import imageRoutes from './routes/imageRoutes.js';
import { globalErrorHandler } from './middleware/globalErrorHandler.js';
import User from './models/userModel.js';


const app = express();
const port = Number(process.env.PORT) || 3000;

app.use(express.json());
app.use('/api/auth', authRoutes);
app.use('/api/students', studentRoutes);
app.use('/api/admin', adminRoutes);
app.use("/api/students", imageRoutes);
app.use(globalErrorHandler);

async function startServer(): Promise<void> {
    await connectDatabase();
    await User.init();
    app.listen(port, () => {
        console.log(`Server is running on http://localhost:${port}`);
    });
}

startServer().catch(() => {
    console.error('Startup failed. Check MongoDB, indexes and port.');
    process.exit(1);
});



