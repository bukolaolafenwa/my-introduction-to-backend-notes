import type { Request, Response, NextFunction } from "express";
import { getAllStudents, getStudentById } from "../services/adminService.js";




// Retrieve all students
export const fetchStudents = async (
    req: Request,
    res: Response,
    next: NextFunction
) => {

    try {

        const students = await getAllStudents();

        res.status(200).json({
            message: "Students retrieved successfully",
            totalStudents: students.length,
            students
        });

    } catch (error) {

        next(error);

    }
};


// Retrieve a single student
// Retrieve a single student
export const fetchStudentById = async (
    req: Request<{ id: string }>,
    res: Response,
    next: NextFunction
) => {

    try {

        const id = req.params.id;

        const student = await getStudentById(id);

        res.status(200).json({
            message: "Student retrieved successfully",
            student
        });

    } catch (error) {

        next(error);

    }
};





// 7. Call the getAllStudents service.
// 8. Await the operation.
// 9. Return an HTTP status code of 200.
// 10. Return a success message.
// 11. Return the total number of retrieved students.
// 12. Return the array of students.
// 13. Create another asynchronous controller named fetchStudentById.
// 14. Retrieve the student's ID from req.params.
// 15. Pass the ID to getStudentById.
// 16. Await the operation.
// 17. Return an HTTP status code of 200.
// 18. Return the individual student's profile.
// 19. Pass any errors to the centralized error handler.
// 20. Export both controllers.