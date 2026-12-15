interface User {
    name: string;
    email: string;
    role: "student" | "admin";
    isLoggedIn: boolean;
};


const student: User = {
    name: "Shalewa",
    email: "shalewa@gmail.com",
    role: "admin",
    isLoggedIn: true
};

function accessDashboard (user: User) {
    if (!user.isLoggedIn) {
        console.log("Please log in");
        
    } else if (user.role !== "admin"){
        console.log("Access denied");
        
    } else {
        console.log("Welcome to the admin dashboard");
        
    }

};

accessDashboard(student);






// -------------
// ## Question
// -------------
// Create a TypeScript program that determines whether a user can access an administrator's dashboard.

// ### Instructions

// 1. Create a file called `practice.ts`.
// 2. Create a `User` interface containing:
//    - Name.
//    - Email.
//    - Role.
//    - Login status.
// 3. The role should accept only `"student"` or `"admin"`.
// 4. Create a student object.
// 5. Create a function called `accessDashboard`.
// 6. The function should:
//    - Display `"Please log in"` if the user is not logged in.
//    - Display `"Access denied"` if the user is logged in but is not an administrator.
//    - Display `"Welcome to the admin dashboard"` if the user is an administrator and is logged in.
// 7. Test all three conditions.