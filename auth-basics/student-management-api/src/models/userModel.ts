import mongoose, { Mongoose, Schema } from 'mongoose';
import type { IUser } from '../types/userTypes.js';


const userSchema = new Schema<IUser>(
    {
        name: {
            type: String,
            required: true,
            minLength: 3,
            trim: true
        },
        email: {
            type: String,
            required: true,
            unique: true,
            lowercase: true,
            trim: true,
            match: /^[^\s@]+@[^\s@]+\.[^\s@]+$/
            
        },
        password: {
            type: String,
            required: true,
            select: false
        },
        role: {
            type: String,
            enum: ["student", "admin"],
            default: "student"
        },
        profilePicture: {
            type: String,
            default: null
        }
    },
    {
        timestamps: true
    }
);

const User = mongoose.model("User", userSchema);

export default User;


// STEP 2: 
// Create the user schema
// File — src/models/userModel.ts

// Create a Mongoose schema named userSchema using the IUser interface created in Step 1.

// Database requirements:
// | Field    | Mongoose type  | Validation       |
// |----------|----------------|------------------|
// | `name` | String | Required, minimum 3 characters, trim |
// | `email` | String | Required, unique, lowercase, trim |
// | `password` | String | Required, excluded from ordinary queries |
// | `role` | String | Student or admin, default student |
// | `profilePicture` | String | Default null |
// | `createdAt` | Date | Automatically generated |
// | `updatedAt` | Date | Automatically generated |


// Instructions
// 1. Create a folder named models inside src.
// 2. Create a file named userModel.ts.
// 3. Import Mongoose and Schema.
// 4. Import the IUser interface.
// 5. Create a schema named userSchema.
// 6. Apply all the database validation rules.
// 7. Enable automatic timestamps.


// Create and export the user model
// File — src/models/userModel.ts

// Continue working in the same file.

// Create a Mongoose model named User that uses the userSchema created in Question 1.
// Instructions
// 1. Locate the closing bracket of the userSchema.
// 2. Underneath the schema, declare a variable named User.
// 3. Call mongoose.model().
// 4. Supply "User" as the model name.
// 5. Supply userSchema as the schema.
// 6. Export the model as the default export.