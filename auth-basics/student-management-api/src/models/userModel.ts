import mongoose, { Mongoose, Schema } from 'mongoose';
import { IUser, IImage, departments, levels } from '../types/userTypes.js';


const imageSchema = new Schema<IImage> (
    {
        url: {
            type: String,
            required: true
        },

        publicId: {
            type: String,
            required: true
        }
    },
    {
        id: false
    }
)

function isStudent (this: IUser){
    return this.role === "student";
};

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
        department: {
            type: String,
            enum: departments,
            required: isStudent
        },
        level: {
            type: Number,
            enum: levels,
            required: isStudent
        },
        profilePicture: {
            // type: String,
            type: imageSchema,
            default: null
        },
        // add portfolio image
        portfolioImages: {
            type: [imageSchema],
            default: []
        },
        resetPasswordToken: {
            type: String,
            select: false
        },
        resetPasswordExpires: {
            type: Date,
            select: false
        },
        sessionVersion: {
            type: Number,
            default: 0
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


// STEP 2:
// 5. Import IUser from userTypes.ts.
// 6. Import IImage from userTypes.ts.
// 7. Import departments.
// 8. Import levels.


// STEP 3: 
// Create the image schema
// Question
// File — src/models/userModel.ts

// Create a Mongoose schema named imageSchema that describes the structure of an image reference stored inside a user document.
// Instructions
// 1. Open src/models/userModel.ts.
// 2. Keep the existing imports.
// 3. Create a constant named imageSchema.
// 4. Create a new instance of Schema.
// 5. Supply IImage as its TypeScript generic.
// 6. Create a field named url.
// 7. Assign it the Mongoose type String.
// 8. Make the field required.
// 9. Create a field named publicId.
// 10. Assign it the Mongoose type String.
// 11. Make the field required.
// 12. Disable automatic _id generation for the image subdocument.


// Create the conditional validation function
// Question
// File — src/models/userModel.ts

// Create a function named isStudent that determines whether the current document represents a student account.

// We will use this function to make the department and academic level compulsory for students.
// Instructions
// 1. Open src/models/userModel.ts.
// 2. Keep the existing imageSchema.
// 3. Create a regular function named isStudent.
// 4. Specify IUser as the TypeScript type of this.
// 5. Retrieve the current document's role using this.role.
// 6. Compare it with "student".
// 7. Return the Boolean result.


// UPDTED USER SCHEMA
// Instructions
// 1. Create a constant named userSchema.
// 2. Create a new Mongoose schema.
// 3. Supply the IUser interface as its generic.
// 4. Define the name field as a required string.
// 5. Enable trimming for name.
// 6. Define the email field as a required string.
// 7. Enable uniqueness for email.
// 8. Enable lowercase conversion.
// 9. Enable trimming.
// 10. Define the password field as a required string.
// 11. Set its select property to false.
// 12. Define role as a string.
// 13. Restrict its values using enum.
// 14. Accept only "student" and "admin".
// 15. Set its default value to "student".
// 16. Define department as a string.
// 17. Supply the departments array to its enum property.
// 18. Assign isStudent to its required property.
// 19. Define level as a number.
// 20. Supply the levels array to its enum property.
// 21. Assign isStudent to its required property.
// 22. Assign imageSchema to profilePicture.
// 23. Set its default value to null.
// 24. Define portfolioImages as an array of imageSchema.
// 25. Set its default value to an empty array.
// 26. Define resetPasswordToken as a string.
// 27. Exclude it from ordinary database queries.
// 28. Define resetPasswordExpires as a date.
// 29. Exclude it from ordinary database queries.
// 30. Define sessionVersion as a number.
// 31. Assign it a default value of 0.
// 32. Enable automatic timestamps.