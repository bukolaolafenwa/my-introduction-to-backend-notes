import User from "../models/userModel.js";
import { departments, levels } from "../types/userTypes.js";
import { hashPassword, comparePassword, validatePassword } from "../utils/passwordUtils.js";
import { generateToken } from "../utils/tokenUtils.js";

import CustomError from "../utils/CustomError.js";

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
        name: name.trim(), email: cleanEmail, department, level, role: "student",
        password: await hashPassword(password)
    });

    return { id: user._id, name: user.name, email: user.email, role: user.role, department, level };
}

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