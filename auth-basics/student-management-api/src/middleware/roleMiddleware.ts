import type { Request, Response, NextFunction } from "express";

import CustomError from "../utils/CustomError.js";


export function authorizeRoles(
    ...allowedRoles: ("student" | "admin")[]
) {

    return (
        req: Request,
        res: Response,
        next: NextFunction
    ) => {

        // Check if the user is authenticated
        if (!req.user) {
            throw new CustomError("Login required", 401);
        }


        // Retrieve the authenticated user's role
        const userRole = req.user.role;


        // Check whether the user has permission
        const hasPermission = allowedRoles.includes(userRole);


        // Prevent unauthorized access
        if (!hasPermission) {
            throw new CustomError(
                "Access denied. You do not have permission to perform this action",
                403
            );
        }


        // Allow the request to proceed
        next();

    };
}