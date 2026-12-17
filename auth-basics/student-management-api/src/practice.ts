import 'dotenv/config';

const secret = process.env.JWT_SECRET;

console.log("JWT secret available:", Boolean(secret));

console.log("JWT secret length:", secret?.length);




// 3. Keep src/utils/passwordUtils.ts unchanged.
// 4. Import "dotenv/config".
// 5. Create a constant named secret.
// 6. Retrieve JWT_SECRET using process.env.
// 7. Assign the retrieved value to secret.
// 8. Call console.log().
// 9. Supply "JWT secret available:" as the first argument.
// 10. Convert secret to a Boolean using Boolean().
// 11. Supply the Boolean result as the second argument.
// 12. Create another console.log() statement.
// 13. Supply "JWT secret length:" as the first argument.
// 14. Retrieve the length of the secret using optional chaining.
// 15. Supply the length as the second argument.
// 16. Save the file.
// 17. Execute the practice script.



// import { hashPassword, comparePassword } from "./utils/passwordUtils.js";


// interface User {
//     name: string;
//     email: string;
//     role: "student" | "admin";
//     isLoggedIn: boolean;
// };


// const student: User = {
//     name: "Shalewa",
//     email: "shalewa@gmail.com",
//     role: "admin",
//     isLoggedIn: true
// };

// function accessDashboard (user: User) {
//     if (!user.isLoggedIn) {
//         console.log("Please log in");
        
//     } else if (user.role !== "admin"){
//         console.log("Access denied");
        
//     } else {
//         console.log("Welcome to the admin dashboard");
        
//     }

// };

// accessDashboard(student);


// export const testPassword = async () => {
//     // variables for correct and incorrect passwords
//     const password = "Shalewa12345";
//     const wrongPassword = "WrongPassword";

//     // getting the hashed password
//     const hash = await hashPassword(password);
//     console.log(hash);

//     // compare correct password and hashed password
//     const correctPassword = await comparePassword(password, hash);
    
//     // compare incorrect password and hashed password
//     const incorrectPassword = await comparePassword(wrongPassword, hash);

//     console.log("Correct Password:", correctPassword);
//     console.log("incorrect Password:", incorrectPassword);
    
// };
// testPassword();







// // -------------
// // ## Question
// // -------------
// // Create a TypeScript program that determines whether a user can access an administrator's dashboard.

// // ### Instructions

// // 1. Create a file called `practice.ts`.
// // 2. Create a `User` interface containing:
// //    - Name.
// //    - Email.
// //    - Role.
// //    - Login status.
// // 3. The role should accept only `"student"` or `"admin"`.
// // 4. Create a student object.
// // 5. Create a function called `accessDashboard`.
// // 6. The function should:
// //    - Display `"Please log in"` if the user is not logged in.
// //    - Display `"Access denied"` if the user is logged in but is not an administrator.
// //    - Display `"Welcome to the admin dashboard"` if the user is an administrator and is logged in.
// // 7. Test all three conditions.


// // ==========
// // NEXT STEP
// // ==========
// // Instructions
// // 1. Open src/practice.ts.
// // 2. Remove the temporary console.log() statement added in Task 3.1.
// // 3. Import hashPassword and comparePassword from passwordUtils.ts.
// // 4. Create an asynchronous function named testPassword.
// // 5. Inside the function, create a variable named password.
// // 6. Assign "Lara12345" to the variable.
// // 7. Call the hashPassword function.
// // 8. Pass the original password into the function.
// // 9. Await the hashing operation.
// // 10. Store the generated hash in a variable named hash.
// // 11. Display the generated hash in the terminal.
// // 12. Call comparePassword using the correct password and the generated hash.
// // 13. Store the result in a variable named correctPassword.
// // 14. Call comparePassword again using an incorrect password and the same hash.
// // 15. Store the result in a variable named incorrectPassword.
// // 16. Display both comparison results.
// // 17. Call the testPassword function.
// // 18. Run the practice file.