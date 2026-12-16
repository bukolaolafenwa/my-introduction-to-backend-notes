import bcrypt from "bcryptjs";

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