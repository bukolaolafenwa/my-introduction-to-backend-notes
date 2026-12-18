import type { StudentQuery } from "../types/studentQueryTypes.js";
import { buildStudentFilter, buildStudentSort } from "../utils/studentQueryUtils.js";


import User from "../models/userModel.js";
import mongoose from "mongoose";
import CustomError from "../utils/CustomError.js";


// Tasks 13-19: getAllStudents
export async function getAllStudents(query: StudentQuery = {}) {
    const filter = buildStudentFilter(query);
    const sort = buildStudentSort(query);
    const page = query.page ?? 1;
    const limit = query.limit ?? 10;
    const skip = (page - 1) * limit;

    const [students, totalStudents] = await Promise.all([
        User.find(filter)
            .select("name email department level role profilePicture portfolioImages createdAt")
            .sort(sort).skip(skip).limit(limit).lean(),
        User.countDocuments(filter)
    ]);
    const totalPages = Math.ceil(totalStudents / limit);
    return {
        students,
        pagination: {
            totalStudents, totalPages, currentPage: page, limit,
            recordsOnPage: students.length,
            hasNextPage: page < totalPages,
            hasPreviousPage: page > 1 && totalPages > 0
        }
    };
}




export async function getStudentById (id: string) {
    // Validate MongoDB ObjectId
    if (!mongoose.isObjectIdOrHexString) {
        throw new CustomError("invalid student Id", 400);
    }

    const student = await User.findOne(
        {
            _id: id,
            role: "student"
        }).select("name email department level role profilePicture portfolioImages createdAt");

         if (!student) {
        throw new CustomError("Student not found", 404);
    }

      return student;

};





// File — src/services/adminService.ts

// Create a service function named getAllStudents that retrieves all registered students from MongoDB.
// Instructions
// 1. Open the services folder inside src.
// 2. Create a file named adminService.ts.
// 3. Import the existing User model.
// 4. Create an asynchronous function named getAllStudents.
// 5. Export the function.
// 6. Create a constant named students.
// 7. Call User.find().
// 8. Supply a query condition that retrieves only users whose role is "student".
// 9. Use the select() method to specify the information to retrieve.
// 10. Include the student's name.
// 11. Include the student's email address.
// 12. Include the student's department.
// 13. Include the student's academic level.
// 14. Include the student's role.
// 15. Include the student's profile picture.
// 16. Include the student's portfolio images.
// 17. Include the student's registration date.
// 18. Exclude sensitive account information.
// 19. Await the database operation.
// 20. Return the retrieved students.



// Retrieve a particular student's profile
// Question
// File — src/services/adminService.ts

// Create an asynchronous function named getStudentById that allows an administrator to retrieve a particular student's profile using their MongoDB document ID.
// Instructions
// 1. Open src/services/adminService.ts.
// 2. Import mongoose.
// 3. Import the existing CustomError class.
// 4. Keep the existing getAllStudents function.
// 5. Underneath it, create an asynchronous function named getStudentById.
// 6. Export the function.
// 7. Create a parameter named id.
// 8. Assign the parameter the TypeScript type string.
// 9. Validate the supplied MongoDB ObjectId.
// 10. Throw a 400 error if the ID format is invalid.
// 11. Create a constant named student.
// 12. Call User.findOne().
// 13. Supply the student's ID as a search condition.
// 14. Supply "student" as the required role.
// 15. Select the student's safe profile information.
// 16. Await the database operation.
// 17. Check whether the student exists.
// 18. Throw a 404 error if the student does not exist.
// 19. Return the retrieved student.