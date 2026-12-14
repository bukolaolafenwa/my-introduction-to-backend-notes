 import mongoose from 'mongoose';

 export async function connectDatabase(): Promise<void> {
    const mongoUri = process.env.MONGODB_URI;
    if (!mongoUri) {
        throw new Error("MONGODB_URI is missing from the environment.");
    }

    await mongoose.connect(mongoUri);
    console.log("Connected to MongoDB!");
 };




// Inside `src/config/database.ts`:
// 1. Import Mongoose.
// 2. Create and export an asynchronous function called `connectDatabase`.
// 3. Specify `Promise<void>` as the function's return type.
// 4. Retrieve the MongoDB connection string from `process.env.MONGODB_URI` and store it in a variable called `mongoUri`.
// 5. Check whether `mongoUri` exists.
// 6. If it is missing, throw an error with the following message:
// MONGODB_URI is missing from the environment.
// 7. Use `mongoose.connect()` to establish a connection to MongoDB.
// 8. Use the `await` keyword to wait for the database connection to complete.
// 9. Display the following message in the terminal when the connection is successful:
// Connected to MongoDB!