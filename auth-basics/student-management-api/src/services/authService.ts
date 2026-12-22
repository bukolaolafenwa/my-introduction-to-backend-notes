import User from "../models/userModel.js";
import { departments, levels } from "../types/userTypes.js";
import { hashPassword, comparePassword, validatePassword } from "../utils/passwordUtils.js";
import { generateToken } from "../utils/tokenUtils.js";
import { sendWelcomeEmail } from "./emailService.js";

import CustomError from "../utils/CustomError.js";

// register user function
export async function registerUser(name: string, email: string, password: string,
    department: string, level: number) {
    if (typeof name !== "string" || !name.trim()) throw new CustomError("Name is required", 400);
    if (typeof email !== "string" || !email.trim()) throw new CustomError("Email is required", 400);
    const cleanEmail = email.trim().toLowerCase();
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(cleanEmail)) throw new CustomError("Invalid email address", 400);
    if (!departments.includes(department)) throw new CustomError("Invalid department", 400);
    if (!levels.includes(level)) throw new CustomError("Invalid academic level", 400);
    validatePassword(password);
    if (await User.exists({ email: cleanEmail })) throw new CustomError("Email already exists", 409);


    const user = await User.create({
        name: name.trim(), 
        email: cleanEmail, 
        department, 
        level, 
        role: "student",
        password: await hashPassword(password)
    });

    // this triggeres the weolcome email
    try {
        await sendWelcomeEmail(
            user.name,
            user.email
        )
    } catch (error) {
        console.warn(
             "Account created. Welcome email could not be confirmed.",
            error instanceof Error
                ? error.message
                : "Unknown error"
        );       
    }

    return { id: user._id, name: user.name, email: user.email, role: user.role, department, level };
}


// login function
export async function loginUser(email: string, password: string) {
    if (typeof email !== "string" || !email.trim() || typeof password !== "string" || !password) {
        throw new CustomError("Email and password are required", 400);
    }
    const user = await User.findOne({ email: email.trim().toLowerCase() }).select("+password");
    if (!user || Buffer.byteLength(password) > 72 || !await comparePassword(password, user.password)) {
        throw new CustomError("Invalid email or password", 401);
    }
    const token = generateToken(user._id.toString(), user.email, user.sessionVersion);
    return { token, role: user.role };
}





// An unsuccessful email request should allow the completed registration to remain successful.
// Instructions
// 1. Open src/services/authService.ts.
// 2. Import sendWelcomeEmail from ./emailService.js.
// 3. Locate the existing registerUser function.
// 4. Retain all existing registration validations.
// 5. Retain the duplicate email check.
// 6. Retain the password hashing operation.
// 7. Locate the User.create() operation.
// 8. Wait for MongoDB to create the student account.
// 9. Underneath the account creation operation, create a try block.
// 10. Call sendWelcomeEmail().
// 11. Retrieve the newly registered student's name using user.name.
// 12. Retrieve their email address using user.email.
// 13. Supply both values to sendWelcomeEmail().
// 14. Await the email operation.
// 15. Create a catch block.
// 16. Log a warning if email delivery cannot be confirmed.
// 17. Retain the existing return statement.
// 18. Retain the existing loginUser function.