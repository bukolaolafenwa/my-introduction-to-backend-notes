export const departments = [
    "Computer Science",
    "Engineering",
    "Accounting",
    "Mathematics",
    "Economics"
];

export const levels = [
    100,
    200,
    300,
    400,
    500
];

export interface IImage {
    url: string;
    publicId: string;
};

// STEP 1
export interface IUser {
    name: string;
    email: string;
    password: string;
    role: "student" | "admin";
    department?: string;
    level?: number;
    // profilePicture: string | null; 
    profilePicture: IImage | null;
    portfolioImages: IImage[];
    resetPasswordToken: string;
    resetPasswordExpires: Date;
    sessionVersion: number;
    createdAt: Date;
    updatedAt: Date;
};




// Instructions
// 1. Open src/types/userTypes.ts.
// 2. Keep the existing department and level arrays.
// 3. Create an interface named IImage.
// 4. Create a property named url.
// 5. Assign url the type string.
// 6. Create another property named publicId.
// 7. Assign publicId the type string.
// 8. Export the interface.


// UPDATES to usertypes and usermodel

// | Property         | TypeScript type | Description |
// |------------------|-----------------|---------|
// | `name`           | `string`| Student's full name |
// | `email`         |`string`| Student's email address|
// | `password`       | `string` | Hashed password |
// | `role` | `"student" \| "admin"` | Account role |
// | `profilePicture` |`string \| null`| Profile picture URL |
// | `createdAt`      | `Date` | Account creation date |
// | `updatedAt`      | `Date` | Last modification date |

// Instructions
// 1. Create a folder named types inside src.
// 2. Create a file named userTypes.ts.
// 3. Create an interface named IUser.
// 4. Define all seven properties.
// 5. Use a union type to restrict the role to "student" or "admin".
// 6. Allow the profile picture to contain a string or null.
// 7. Export the interface.


// Define the accepted departments
// Question
// File — src/types/userTypes.ts

// Create an exported array named departments containing the five academic departments accepted by the Student Management API.
// Instructions
// 1. Create a folder named types inside src.
// 2. Create a file named userTypes.ts.
// 3. Create a constant named departments.
// 4. Assign an array to the constant.
// 5. Add "Computer Science".
// 6. Add "Engineering".
// 7. Add "Accounting".
// 8. Add "Mathematics".
// 9. Add "Economics".
// 10. Export the constant.


// Why are we creating this array?
// We will reuse the accepted departments during:
// - Registration validation.
// - Mongoose schema validation.
// - Student filtering.
// - Student data seeding.


// Define the academic levels
// Question
// File — src/types/userTypes.ts

// Create an exported array named levels that contains the academic levels accepted by the application.
// Instructions
// 1. Open src/types/userTypes.ts.
// 2. Keep the existing departments array.
// 3. Create a constant named levels.
// 4. Assign an array to the constant.
// 5. Add the numerical values 100, 200, 300, 400 and 500.
// 6. Ensure the values are numbers.
// 7. Export the constant.



// Create the image interface
// Question
// File — src/types/userTypes.ts

// Create an interface named IImage that describes the information required to identify an image uploaded to Cloudinary.
// Requirements
// | Property | Type      | Purpose             |
// |----------|-----------|---------------------|
// | `url` | `string` | Address used to display the image |
// | `publicId` | `string` | Identifier used to manage the image |
// Instructions
// 1. Open src/types/userTypes.ts.
// 2. Keep the existing department and level arrays.
// 3. Create an interface named IImage.
// 4. Create a property named url.
// 5. Assign url the type string.
// 6. Create another property named publicId.
// 7. Assign publicId the type string.
// 8. Export the interface.


// UPDATE USER INTERFACE:
// | Property | Type       | Description       |
// |----------|------------|-------------------|
// | `name`.  | `string`   | Full name |
// | `email`  | `string` | Email address |
// | `password`| `string` | Hashed password |
// | `role`   | `"student" \| "admin"` | Account role |
// | `department`| `string` | Academic department |
// | `level` | `number` | Academic level |
// | `profilePicture`| `IImage \| null` | Profile image |
// | `portfolioImages`| `IImage[]` | Uploaded portfolio images |
// | `resetPasswordToken`| `string` | Password recovery token digest |
// | `resetPasswordExpires` | `Date` | Recovery token expiration |
// | `sessionVersion` | `number` | Current session version |
// | `createdAt` | `Date` | Account creation date |
// | `updatedAt` | `Date` | Last update date |

// Instructions
// 1. Open src/types/userTypes.ts.
// 2. Keep the existing arrays and IImage interface.
// 3. Create an interface named IUser.
// 4. Create a property named name.
// 5. Assign it the type string.
// 6. Create a property named email.
// 7. Assign it the type string.
// 8. Create a property named password.
// 9. Assign it the type string.
// 10. Create a property named role.
// 11. Restrict it to "student" or "admin".
// 12. Create an optional property named department.
// 13. Assign it the type string.
// 14. Create an optional property named level.
// 15. Assign it the type number.
// 16. Create a property named profilePicture.
// 17. Allow it to contain an IImage object or null.
// 18. Create a property named portfolioImages.
// 19. Assign it an array of IImage objects.
// 20. Create an optional property named resetPasswordToken.
// 21. Assign it the type string.
// 22. Create an optional property named resetPasswordExpires.
// 23. Assign it the type Date.
// 24. Create a property named sessionVersion.
// 25. Assign it the type number.
// 26. Create a property named createdAt.
// 27. Assign it the type Date.
// 28. Create a property named updatedAt.
// 29. Assign it the type Date.
// 30. Export the interface.



// Why are department and level optional?
// Both students and administrators will use the same account model.

// Students require academic departments and levels.

// Administrators may have neither.

// We will configure the Mongoose schema to require these fields specifically for student accounts.
// Why have we not included an id property?
// Mongoose automatically provides an _id property for the document.

// We can retrieve the identifier using:
// user._id

// Why are we creating password recovery properties now?
// These properties will be required when we implement forgotten-password and reset-password functionality.
// What is sessionVersion?
// A session version is a numerical value stored in a user's account that allows the application to invalidate previously issued login tokens.

// A newly registered account will have:
// sessionVersion: 0

// After a successful password reset, the application will increment it.
// sessionVersion: 1

// Previously issued tokens containing version 0 will then fail the session-version check.

// We will examine this in detail when we introduce JWT authentication.