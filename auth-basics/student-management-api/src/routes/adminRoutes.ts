import { Router } from "express";

import { authenticate } from "../middleware/authMiddleware.js";

import { authorizeRoles } from "../middleware/roleMiddleware.js";

import {
    fetchStudents,
    fetchStudentById
} from "../controllers/adminController.js";


const router = Router();


// Administrator dashboard
router.get(
    "/dashboard",
    authenticate,
    authorizeRoles("admin"),

    (req, res) => {
        res.status(200).json({
            message: "Welcome to the admin dashboard",
            admin: req.user
        });
    }
);


// Retrieve all students
router.get(
    "/students",
    authenticate,
    authorizeRoles("admin"),
    fetchStudents
);


// Retrieve a single student
router.get(
    "/students/:id",
    authenticate,
    authorizeRoles("admin"),
    fetchStudentById
);


export default router;