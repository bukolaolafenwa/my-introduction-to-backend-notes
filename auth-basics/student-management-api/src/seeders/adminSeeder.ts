import 'dotenv/config';
import mongoose from 'mongoose';
import { connectDatabase } from '../config/database.js';
import User from '../models/userModel.js';

import { hashPassword, validatePassword } from '../utils/passwordUtils.js';


// create a function to seed the admin
async function seedAdmin (): Promise<void> {

    try {
        
         // Retrieve/Read administrator credentials
        const name = process.env.ADMIN_NAME;

        const email = process.env.ADMIN_EMAIL
        ?.trim()
        .toLowerCase();
 
        const adminPassword = process.env.ADMIN_PASSWORD;


         // Validate required information
         if (!name || !email || !adminPassword) {
            throw new Error("Administrator credentials are required")
         };


              // Validate email format
        const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

        if (!emailPattern.test(email)) {
            throw new Error("Invalid administrator email address")
        };


        // Validate password
        validatePassword(adminPassword);

           // Connect to MongoDB
        await connectDatabase();

        await User.init();


        // Retrieve existing account
        const existingUser = await User.findOne({
            email
        });


        // Prevent student promotion
        if (existingUser && existingUser.role !== "admin") {
            throw new Error("This email already belongs to a student account");
        }


        // Prevent duplicate administrator creation
        if (existingUser) {
            console.log("Administrator already exists");
            
            return;
        }



            // Hash password
            const hashedPassword = await hashPassword(adminPassword);


               // Create administrator
         const admin =  await User.create({
                name,
                email,
                password: hashedPassword,
                role: "admin"
               });


               console.log("Administrator created successfully");
               console.log("Admin Name:", admin.name);
               console.log("Admin Role:", admin.role);
                        

    } catch (error: unknown) {
        if (error instanceof Error) {
            console.error("Administrator seeding failed:",
              error.message);
            
        } else {
            console.error("An unexpected error occurred")
            
        };

            process.exitCode = 1;

    } finally {
       await mongoose.disconnect();

       console.log("Database connection closed");
       
    }
};


seedAdmin().catch(() => {
    console.error("Administrator seeder could not finish");
    
    process.exitCode = 1;
});