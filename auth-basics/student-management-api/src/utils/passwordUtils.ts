import bcrypt from "bcryptjs";
import CustomError from "./CustomError.js";

export function validatePassword (password: string) {
    if (typeof password !== "string" || password.trim() === "") {
        throw new CustomError("Password is missing.", 400);
    }


    if (Array.from(password).length < 8) {
        throw new CustomError("Password must contain at least 8 characters.", 400);
    }

    if (Buffer.byteLength(password) > 72) {
        throw new CustomError("Password must not exceed 72 bytes.", 400);
    };
}


// this is relevant for sign up.
export const hashPassword = async (password: string): Promise<string> => {
    const saltRounds = 12;
    const hashedPassword = await bcrypt.hash(password, saltRounds);
    return hashedPassword;
};

// for sign/log in
export const comparePassword = async (password: string, hashedPassword: string ): Promise<boolean> => {
const isMatch = await bcrypt.compare(password, hashedPassword);
return isMatch;
};


// Instructions - Beginning
// 1. Open src/utils/passwordUtils.ts.
// 2. Import bcrypt from the bcryptjs package.
// 3. Create an asynchronous function named hashPassword.
// 4. Give the function one parameter named password.
// 5. Assign the parameter the TypeScript type string.
// 6. Create a variable named saltRounds.
// 7. Assign 12 to saltRounds.
// 8. Create another variable named hashedPassword.
// 9. Call the bcrypt.hash() method.
// 10. Pass the original password as the first argument.
// 11. Pass saltRounds as the second argument.
// 12. Await the hashing operation.
// 13. Store the generated hash in hashedPassword.
// 14. Return the generated hash.
// 15. Export the function.



// Instructions for compare password
// 1. Open src/utils/passwordUtils.ts.
// 2. Locate the closing brace of the existing hashPassword function.
// 3. Move to a new line underneath it.
// 4. Create another asynchronous function named comparePassword.
// 5. Give the function two parameters.
// 6. Name the first parameter password.
// 7. Name the second parameter hashedPassword.
// 8. Assign both parameters the TypeScript type string.
// 9. Create a variable named isMatch.
// 10. Call the bcrypt.compare() method.
// 11. Pass the supplied plain-text password as the first argument.
// 12. Pass the stored password hash as the second argument.
// 13. Await the comparison operation.
// 14. Store the result in isMatch.
// 15. Return the Boolean result.
// 16. Export the function.


// STEP 2: 
// Question
// File — src/utils/passwordUtils.ts

// Create a reusable function named validatePassword that checks whether a supplied password satisfies the application's password requirements.

// Keep the original hashPassword and comparePassword functions created in Practical Task 3.
// Instructions
// 1. Open src/utils/passwordUtils.ts.
// 2. Keep the existing bcrypt import.
// 3. Import CustomError from ./CustomError.
// 4. Create a function named validatePassword.
// 5. Give the function one parameter named password.
// 6. Assign the parameter the type string.
// 7. Check whether the supplied value is a string.
// 8. Check whether the password is empty or contains only whitespace.
// 9. Throw a 400 error if the password is missing.
// 10. Use Array.from(password).length to determine the number of Unicode code points.
// 11. Check whether the password contains fewer than eight code points.
// 12. Throw a 400 error if the password is too short.
// 13. Use Buffer.byteLength(password) to determine the UTF-8 byte size.
// 14. Check whether the password exceeds 72 bytes.
// 15. Throw a 400 error if the password exceeds 72 bytes.
// 16. Export the validation function.
// 17. Preserve the original password value without trimming it before hashing.


// EXPECTED VALIDATION RESULTS:
// | Password     | Result         |
// |--------------|----------------|
// | Empty string | Rejected |
// | `"12345"`    | Rejected |
// | `"Shalewaa12345"`| Accepted |
// | 72 ASCII characters | Accepted |
// | 73 ASCII characters | Rejected |
// | 20 four-byte emoji | Rejected |
// | Eight spaces | Rejected |