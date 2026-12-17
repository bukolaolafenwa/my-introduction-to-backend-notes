import User from "../models/userModel.js";
import CustomError from "../utils/CustomError.js";

export async function getStudentProfile(id: string) {
    const student = await User.findById(id)
        .select("name email role department level profilePicture portfolioImages createdAt");
    if (!student) throw new CustomError("Account not found", 404);
    return student;
}