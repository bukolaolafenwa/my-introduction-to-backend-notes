import type { Request, Response } from "express";
import CustomError from "../utils/CustomError.js";
import { getStudentProfile } from "../services/studentService.js";

function userId(req: Request) {
    if (!req.user) throw new CustomError("Login required", 401);
    return req.user.id;
}

export async function getProfile(req: Request, res: Response) {
    const student = await getStudentProfile(userId(req));
    res.json({ message: "Profile retrieved successfully", student });
}