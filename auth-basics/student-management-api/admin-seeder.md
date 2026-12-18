Files to be used

New file to create
src/seeders/adminSeeder.ts


Existing files to modify
.env
package.json


Existing files to examine and reuse
src/config/database.ts
src/models/userModel.ts
src/types/userTypes.ts
src/utils/passwordUtils.ts
.gitignore


Files that do not require modification
src/server.ts
src/practice.ts
src/routes/authRoutes.ts
src/controllers/authController.ts
src/services/authService.ts


=========================
WE DO THIS BELOW AFTER CREATING OUR ADMINSEEDER.
File 3 — package.json
Update the existing scripts property.
"scripts": {
    "dev": "tsx watch src/server.ts",
    "typecheck": "tsc --noEmit",
    "build": "tsc",
    "start": "node dist/server.js",
    "seed:admin": "tsx src/seeders/adminSeeder.ts"
}

Complete execution commands
Check TypeScript
npm run typecheck

Create the administrator
npm run seed:admin

Verify duplicate prevention
npm run seed:admin

Start the application
npm run dev

Test administrator authentication
POST http://localhost:3000/api/auth/login

Test authenticated profile retrieval
GET http://localhost:3000/api/students/profile

No additional npm dependencies are required for this practical task.
Updated project structure
student-management-api/
├── node_modules/
├── src/
│   ├── config/
│   │   └── database.ts
│   ├── controllers/
│   │   ├── authController.ts
│   │   ├── homeController.ts
│   │   └── studentController.ts
│   ├── middleware/
│   │   ├── authMiddleware.ts
│   │   └── globalErrorHandler.ts
│   ├── models/
│   │   └── userModel.ts
│   ├── routes/
│   │   ├── authRoutes.ts
│   │   ├── homeRoutes.ts
│   │   └── studentRoutes.ts
│   ├── seeders/
│   │   └── adminSeeder.ts
│   ├── services/
│   │   ├── authService.ts
│   │   └── studentService.ts
│   ├── types/
│   │   ├── express.d.ts
│   │   └── userTypes.ts
│   ├── utils/
│   │   ├── CustomError.ts
│   │   ├── passwordUtils.ts
│   │   └── tokenUtils.ts
│   ├── practice.ts
│   └── server.ts
├── .env
├── .gitignore
├── package.json
├── package-lock.json
└── tsconfig.json




========================
PRACTICAL TASK — Retrieve Students' Profiles as an Administrator
Files to create
src/services/adminService.ts
src/controllers/adminController.ts

File to update
src/routes/adminRoutes.ts

Create the administrator service
Question
File — src/services/adminService.ts

Create a service function named getAllStudents that retrieves all registered students from MongoDB.
Instructions
1. Open the services folder inside src.
2. Create a file named adminService.ts.
3. Import the existing User model.
4. Create an asynchronous function named getAllStudents.
5. Export the function.
6. Create a constant named students.
7. Call User.find().
8. Supply a query condition that retrieves only users whose role is "student".
9. Use the select() method to specify the information to retrieve.
10. Include the student's name.
11. Include the student's email address.
12. Include the student's department.
13. Include the student's academic level.
14. Include the student's role.
15. Include the student's profile picture.
16. Include the student's portfolio images.
17. Include the student's registration date.
18. Exclude sensitive account information.
19. Await the database operation.
20. Return the retrieved students.

SOLUTION:
import User from "../models/userModel.js";

export async function getAllStudents () {
    const students = await User.find
    ({role: "student"}).select
    ("name email department level role profilePicture portfolioImages createdAt"
       )
        return students;
};


=================================
Task 12.3 — Create the administrator controller
Question
File — src/controllers/adminController.ts

Create two controller functions responsible for processing administrator requests to retrieve all students and individual student profiles.
Instructions
1. Open the controllers folder inside src.
2. Create a file named adminController.ts.
3. Import the RequestHandler type from Express.
4. Import getAllStudents from the administrator service.
5. Import getStudentById from the administrator service.
6. Create an asynchronous controller named fetchStudents.
7. Call the getAllStudents service.
8. Await the operation.
9. Return an HTTP status code of 200.
10. Return a success message.
11. Return the total number of retrieved students.
12. Return the array of students.
13. Create another asynchronous controller named fetchStudentById.
14. Retrieve the student's ID from req.params.
15. Pass the ID to getStudentById.
16. Await the operation.
17. Return an HTTP status code of 200.
18. Return the individual student's profile.
19. Pass any errors to the centralized error handler.
20. Export both controllers.