import type { Request, Response } from "express";
import { registerUser, loginUser } from "../services/authService.js";

export async function register(req: Request, res: Response) {
    const { name, email, password, department, level } = req.body ?? {};
    const user = await registerUser(name, email, password, department, level);
    res.status(201).json({ message: "Registration successful", user });
}

export async function login(req: Request, res: Response) {
    const { email, password } = req.body ?? {};
    const result = await loginUser(email, password);
    res.json({ message: "Login successful", ...result });
}