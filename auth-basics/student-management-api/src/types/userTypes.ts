export interface IUser {
    name: string;
    email: string;
    password: string;
    role: "student" | "admin";
    profilePicture: string | null;
    createdAt: Date;
    updatedAt: Date;
};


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
