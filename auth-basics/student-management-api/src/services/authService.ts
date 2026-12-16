import User from '../models/userModel.js';
import { hashPassword } from '../utils/passwordUtils.js';

// 2. create function
function registerUser (name: string, email: string, password: string) {

    // validation
    if (
        !name.trim() ||
        !email.trim() ||
        !password.trim() ||
        typeof name !== 'string' ||
        typeof email !== 'string' ||
        typeof password !== 'string'
    ) {
        throw new Error("All fields are required");
    }

    // 3. We have confirmed that the required fields contain strings. We can now validate their individual lengths and formats.
    if (name.trim().length < 3) {
        throw new Error("Name must be at least 3 characters.");
    };


    // The student's name has been validated. We will now validate the password before attempting to hash it.


};


// Inside registerUser, immediately after the required-field validation, check whether the student's name contains at least three characters after removing surrounding spaces.



// ===================================
// 1. — Import the required dependencies
// Question
// File — src/services/authService.ts

// Create the authentication service file and import the dependencies required to access MongoDB and hash passwords.
// Instructions
// 1. Create a folder named services inside src.
// 2. Create a file named authService.ts.
// 3. Import the User model.
// 4. Import the hashPassword function created previously.

// 2. Underneath the existing imports, create an asynchronous function named registerUser.

// The function should receive three parameters.
// | Parameter | Type     |
// |-----------|----------|
// | `name`    | `string` |
// | `email`   | `string` |
// | `password`| `string` |


// 3. Validate required registration fields
// Question
// File — src/services/authService.ts

// Inside registerUser, write a conditional statement that prevents registration when:
// - The name is missing.
// - The email is missing.
// - The password is missing.
// - Any field contains an incorrect data type.
// - Any field contains only spaces.
// Use throw new Error to stop the registration operation and pass an error: "All fields are required" to the calling function.

// Validate the student's name
// Question
// File — src/services/authService.ts

// Inside registerUser, immediately after the required-field validation, check whether the student's name contains at least three characters after removing surrounding spaces. If less than 3 characters, throw the error: "Name must be at least 3 characters.".