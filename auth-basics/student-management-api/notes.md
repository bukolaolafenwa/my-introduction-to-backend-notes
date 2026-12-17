# WEEKLY LESSON — AUTHENTICATION, AUTHORIZATION, BREVO, CLOUDINARY AND MULTER

Course: TypeScript Full Stack Development  
Project: Student Management API  
Tools: Node.js, Express, TypeScript, bcrypt, JWT, Brevo, Multer, Cloudinary and Postman.

---

# WEEKLY LEARNING OBJECTIVES

By the end of this week, students should be able to:

1. Explain authentication and authorization.
2. Understand separation of concerns in backend development.
3. Differentiate between routes, controllers, services and middleware.
4. Register users and validate registration information.
5. Hash and compare passwords using bcrypt.
6. Generate a JWT secret.
7. Generate and verify JSON Web Tokens.
8. Create authentication middleware.
9. Implement role-based authorization.
10. Configure Brevo and send automated emails.
11. Implement forgot password and reset password functionality.
12. Configure Cloudinary.
13. Receive files using Multer middleware.
14. Upload single and multiple images.
15. Associate uploaded images with authenticated users.
16. Test backend endpoints using Postman.


## Project overview

We will build a Student Management API that allows students to register, log in, retrieve their profiles, reset their passwords and upload their profile pictures.

Administrators will have additional permissions to retrieve all students and upload multiple school gallery images.

### User permissions

| Operation                                | Visitor | Student | Admin |
|------------------------------------------|---------|---------|-------|
| Register                                 | ✅      | ✅       | ✅    |
| Login                                    | ✅      | ✅       | ✅    |
| Request password reset                   | ✅      | ✅       | ✅.   |
| Reset password with valid recovery token | ✅      | ✅       | ✅.   |
| View own profile                         | ❌      | ✅       | ✅    |
| Upload own profile picture               | ❌      | ✅       | ✅    |
| Access admin dashboard                   | ❌      | ❌       | ✅    |
| View all registered students             | ❌      | ❌       | ✅    |
| Upload school gallery images             | ❌      | ❌       | ✅    |
| View school gallery                      | ✅      | ✅       | ✅.   |




# Authentication, Registration, Password Hashing and JWT

## 1. Introduction to authentication

### What is authentication?
Authentication is the process of verifying the identity of a user.
It answers the question:
Who are you?

Imagine you want to log into your school portal. You are required to provide your email address and password.
The application checks whether the information you provided corresponds to an existing account.
If the information is correct, you are authenticated.

### Real-life examples of authentication

- Logging into Gmail.
- Unlocking your phone using a fingerprint.
- Logging into Instagram.
- Entering a one-time password (OTP).
- Signing into a banking application.
- Signing in with Google.

-----------------------------------

## 2. Introduction to authorization

### What is authorization?
Authorization is the process of determining what a user is permitted to do.
It answers the question:
What are you allowed to do?

Imagine a school management application with three different categories of users.

| User          | Permissions                                      |
|---------------|--------------------------------------------------|
| Student    | View personal information and results |
| Teacher    | Upload results and manage assigned classes |
| Administrator | Manage students, teachers and school information |

All three users can log in, but they have different permissions.


-----------------------------------
### Authentication vs authorization
-----------------------------------
| Authentication        | Authorization              |
|-----------------------|----------------------------|
| Verifies a user's identity             | Checks a user's permissions         |
| Determines whether a user is logged in | Determines what a user can access   |
| Uses credentials and tokens            | Uses roles and permissions          |
| Usually happens first                  | Usually follows authentication      |
| Failure returns 401                    | Insufficient permissions return 403 |


-------------------
# Practical Task 1 — Authentication and authorization using TypeScript

## Why are we starting with this task?

Before implementing authentication and authorization in a backend application, we need to understand how these concepts work using the TypeScript concepts we have already learned.

We will apply our knowledge of interfaces, objects, functions, conditional statements and logical operators.


-------------
## Question
-------------
Create a TypeScript program that determines whether a user can access an administrator's dashboard.

### Instructions

1. Create a file called `practice.ts`.
2. Create a `User` interface containing:
   - Name.
   - Email.
   - Role.
   - Login status.
3. The role should accept only `"student"` or `"admin"`.
4. Create a student object.
5. Create a function called `accessDashboard`.
6. The function should:
   - Display `"Please log in"` if the user is not logged in.
   - Display `"Access denied"` if the user is logged in but is not an administrator.
   - Display `"Welcome to the admin dashboard"` if the user is an administrator and is logged in.
7. Test all three conditions.




========================================
16 DECEMBER 2026
PASSWORD HASHING
========================================
What is Password Hashing?
Password hashing is the process of transforming a password into a protected representation using a password-hashing algorithm.

For example, Shalewa supplies the following password.
Shalewa12345

After hashing, the result may look like this.
$2b$12$JrgjFov8a6e5zdXFCEFxl.278SjSB4KNmhpLJBWgZHjN7BYA2H1h

The generated value is called a password hash.

The backend saves the generated hash in the database.
{
  "name": "Lara",
  "email": "lara@example.com",
  "password": "$2b$12$JrgjFov8a6e5zdXFCEFxl.278SjSB4KNmhpLJBWgZHjN7BYA2H1h"
}

The hash above is illustrative. Your application will generate its own hash during the practical exercise.

Why should we hash passwords?
- To protect users' passwords.
- To prevent passwords from being stored as readable text.
- To reduce the impact of database exposure.
- To make password guessing computationally expensive.
- To allow applications to verify passwords without storing their original values.


| Hashing                | Encryption              |
|------------------------|-------------------------|
| Designed to be a one-way operation | Designed to be reversible with the appropriate key |
| Produces a hash | Produces ciphertext |
| Used for password verification | Used when information needs to be recovered |
| Does not require a decryption operation | Requires a decryption key to recover the original information |
| Example — bcrypt | Example — AES |


----------------------
Introduction to bcrypt
----------------------
What is bcrypt?

Bcrypt is a password-hashing algorithm designed to protect passwords by making password hashing computationally expensive.

In our Student Management API, we will use the bcryptjs package.

Bcrypt provides several useful operations.
| Method           | Responsibility           |
|------------------|--------------------------|
| `bcrypt.hash()` | Generates a password hash |
| `bcrypt.compare()` | Checks whether a password matches an existing hash |
| `bcrypt.genSalt()` | Generates a random salt |
| `bcrypt.getRounds()` | Retrieves the cost factor from an existing hash |
| `bcrypt.getSalt()` | Retrieves the salt information from an existing hash |

During this practical lesson, we will primarily use bcrypt.hash() and bcrypt.compare().

---------------
## How password hashing works during registration
1. The student enters a password while creating an account.
2. The backend receives the plain-text password.
3. Bcrypt generates a random value called a salt.
4. Bcrypt combines the password with the salt and performs the hashing process.
5. A password hash is generated.
6. The backend saves the password hash in MongoDB instead of the original password.

## How password comparison works during login
1. The student enters their email address and password.
2. The backend searches MongoDB for an account associated with the email address.
3. If the account exists, the backend retrieves the stored password hash.
4. Bcrypt uses the salt and cost factor contained in the stored hash to verify the submitted password.
5. If the password matches, bcrypt returns `true`, and the student is allowed to log in.
6. If the password does not match, bcrypt returns `false`, and the login attempt is rejected.

Key takeaway: During registration, we use `bcrypt.hash()` to generate a password hash. During login, we use `bcrypt.compare()` to verify the password. We never need to reverse the hash to retrieve the original password.




--------------------
5. Understanding salts
What is a salt?
A salt is a random value generated and incorporated into the password-hashing process.

It helps ensure that users with identical passwords can have different password hashes.

Imagine that two students register using the same password.
| Student | Password     |
|---------|--------------|
| Lara    | `Student123` |
| David   | `Student123` |
After hashing, their stored information could look like this.

Student	Generated hash (shortened)
Shalewa	$2b$12$JrgjFov8a6e5...
David	$2b$12$M8yDr2b9nP4x...

Although both students supplied the same password, their generated hashes are different because bcrypt generated different salts.

Do we need to manually generate and store the salt? No, Bcrypt can generate and manage the salt automatically.

When we write:
await bcrypt.hash(password, 12);

Bcrypt automatically generates a random salt and includes the salt information in the resulting hash.

We do not need to create a separate database field for the salt.

-----------------------
Understanding the bcrypt cost factor
Consider the following statement.
await bcrypt.hash(password, 12);

What does the number 12 represent?
The number represents the cost factor, sometimes referred to as salt rounds.
The cost factor determines how computationally expensive the hashing operation is. A higher cost factor requires more computational work.

Can the cost factor vary?
Yes.
await bcrypt.hash(password, 8);

await bcrypt.hash(password, 10);

await bcrypt.hash(password, 12);

await bcrypt.hash(password, 14);

Each of these statements uses a different computational cost.

------------
Understanding the mathematical relationship
Bcrypt's main work factor increases exponentially.
| Cost factor | Calculation | Main work factor |
|-------------|-------------|------------------|
| 8           | 2⁸          | 256 |
| 9           | 2⁹          | 512 |
| 1           | 2¹⁰         | 1,024 |
| 11          | 2¹¹         | 2,048 |
| 12          | 2¹²         | 4,096 |
| 13          | 2¹³         | 8,192 |
| 14          | 2¹⁴         | 16,384 |
| 15          | 2¹⁵         | 32,768 |

Increasing the cost factor by one approximately doubles the main computational workload.

For example, a cost factor of 12 requires approximately four times the main computational work of a cost factor of 10.
--------
Why do we need a cost factor?
Imagine that a password-hashing operation takes a fraction of a millisecond.

A person attempting to guess passwords could perform a large number of guesses within a short period.

Increasing the cost factor makes each password verification more computationally expensive.

However, the application also needs to perform legitimate registration and login operations efficiently.

The appropriate cost factor depends on the server's processing capacity and application requirements. For this lesson, we will use a cost factor of 12.



---------------------
Understanding the structure of a bcrypt hash
Consider the following generated hash.
$2b$12$JrgjFov8a6e5zdXFCEFxl.278SjSB4KNmhpLJBWgZHjN7BYA2H1h

A standard bcrypt hash contains 60 characters and consists of four important components.
| Component  | Value         | Purpose         |
|------------|---------------|-----------------|
| Algorithm identifier | `$2b$` | Identifies the bcrypt version |
| Cost factor | `12` | Specifies the computational cost |
| Salt | `JrgjFov8a6e5zdXFCEFxl.` | Random value incorporated into hashing |
| Hash result | `278SjSB4KNmhpLJBWgZHjN7BYA2H1h` | Encoded result of the hashing operation |



----------------------------
Practical Task 3 — Hash and compare passwords
General question
Create reusable TypeScript utility functions that allow the Student Management API to securely hash passwords during registration and verify passwords during login.

After creating the functions, test them independently using a TypeScript practice file.

Files to be used:
| File           | Action        | Responsibility |
|----------------|---------------|----------------|
| `package.json` | Check or update | Configure the practice script |
| `src/utils/passwordUtils.ts` | Create | Store reusable password utility functions |
| `src/practice.ts` | Create or update | Test password hashing and comparison |


-----------------------------------------------------
| Function       | Parameters | Expected return type|
|----------------|------------|--------------------|
| `hashPassword` | `password` | `Promise<string>` |
| `comparePassword` | `password`, `hashedPassword` | `Promise<boolean>` |


Practice Data
--------------------------------------
| Property         | Value           |
|------------------|-----------------|
| Student's name   | Shalewa.        |
| Original password| `Shalewa12345`     |
| Incorrect password| `WrongPassword`|
| Cost factor      | `12`.           |


-----------------------------
Step 2 — Create the required files
Location — student-management-api/src

Create the following structure.
student-management-api/
├── src/
│   ├── controllers/
│   │   └── homeController.ts
│   ├── routes/
│   │   └── homeRoutes.ts
│   ├── utils/
│   │   └── passwordUtils.ts
│   ├── practice.ts
│   └── server.ts
├── .env
├── .gitignore
├── package.json
└── tsconfig.json

-------
UTILS:
What is a utility function?
A utility function is a reusable function that performs a specific operation.

For example:
- Hashing passwords.
- Comparing passwords.
- Generating authentication tokens.
- Verifying authentication tokens.
- Generating password recovery tokens.
Instead of repeatedly writing the same functionality in different parts of our application, we can create reusable utility functions and import them whenever required.

Why do we need two separate files?
| File               | Responsibility            |
|--------------------|---------------------------|
| `passwordUtils.ts` | Contains reusable application functionality |
| `practice.ts` | Allows us to independently test that functionality |

We will later import our password utility functions into the authentication service.


Significance of Task 3.1
This task introduces separation of concerns by separating reusable application functionality from independent testing.

How this leads to Task 3.2
We have created the file that will contain our reusable password functions and confirmed that we can execute TypeScript practice exercises.

We will now open src/utils/passwordUtils.ts and implement our first password utility function.


Task 3.2 — Create the password-hashing function
Question
File — src/utils/passwordUtils.ts
-------
Create a reusable asynchronous function named hashPassword that receives a plain-text password from a user and returns a bcrypt password hash.

The function should use a cost factor of 12.
Function requirements:
| Requirement    | Specification   |
|----------------|-----------------|
| Function name  | `hashPassword`  |
| Parameter name | `password`      |
| Parameter type | `string`        |
| Cost factor    | `12`            |
| Bcrypt method  | `bcrypt.hash()` |
| Return type    | `Promise<string>`|
| Export function| Yes             |

Instructions
1. Open src/utils/passwordUtils.ts.
2. Import bcrypt from the bcryptjs package.
3. Create an asynchronous function named hashPassword.
4. Give the function one parameter named password.
5. Assign the parameter the TypeScript type string.
6. Create a variable named saltRounds.
7. Assign 12 to saltRounds.
8. Create another variable named hashedPassword.
9. Call the bcrypt.hash() method.
10. Pass the original password as the first argument.
11. Pass saltRounds as the second argument.
12. Await the hashing operation.
13. Store the generated hash in hashedPassword.
14. Return the generated hash.
15. Export the function.



Task 3.3 — Create the password comparison function
Question
File — src/utils/passwordUtils.ts

Continue working inside the same file used in Task 3.2.

Retain the existing bcrypt import and the hashPassword function.

Underneath the hashPassword function, create another asynchronous function named comparePassword that determines whether a supplied plain-text password matches a previously generated password hash.
Function requirements:
Instructions
1. Open src/utils/passwordUtils.ts.
2. Locate the closing brace of the existing hashPassword function.
3. Move to a new line underneath it.
4. Create another asynchronous function named comparePassword.
5. Give the function two parameters.
6. Name the first parameter password.
7. Name the second parameter hashedPassword.
8. Assign both parameters the TypeScript type string.
9. Create a variable named isMatch.
10. Call the bcrypt.compare() method.
11. Pass the supplied plain-text password as the first argument.
12. Pass the stored password hash as the second argument.
13. Await the comparison operation.
14. Store the result in isMatch.
15. Return the Boolean result.
16. Export the function.


=============================
Task 3.4 — Test password hashing and comparison
Question
File to update — src/practice.ts

File to import from — src/utils/passwordUtils.ts

Using the two utility functions created in Tasks 3.2 and 3.3, write a TypeScript program that demonstrates how passwords are hashed during registration and compared during login.

Practice data:
| Property          | Value |
|-------------------|---|
| Original password | `Shalewa12345` |
| Correct login password | `Shalewa12345` |
| Incorrect login password | `WrongPassword` |


Instructions
1. Open src/practice.ts.
2. Remove the temporary console.log() statement added in Task 3.1.
3. Import hashPassword and comparePassword from passwordUtils.ts.
4. Create an asynchronous function named testPassword.
5. Inside the function, create a variable named password.
6. Assign "Lara12345" to the variable.
7. Call the hashPassword function.
8. Pass the original password into the function.
9. Await the hashing operation.
10. Store the generated hash in a variable named hash.
11. Display the generated hash in the terminal.
12. Call comparePassword using the correct password and the generated hash.
13. Store the result in a variable named correctPassword.
14. Call comparePassword again using an incorrect password and the same hash.
15. Store the result in a variable named incorrectPassword.
16. Display both comparison results.
17. Call the testPassword function.
18. Run the practice file.




========================================
NEXT TASK — User Registration Using MongoDB and Mongoose
========================================
Introduction
Imagine that Shalewa visits a student management platform and wants to create an account.

She provides the following information through a registration form.
{
  "name": "Lara",
  "email": "shalewa@example.com",
  "password": "shalewa12345"
}

When Shalewa clicks the registration button, the frontend sends her information to the backend.

The backend must:
1. Receive her registration information.
2. Check whether all required fields have been provided.
3. Validate her email address.
4. Validate her password.
5. Check whether another account already uses her email address.
6. Hash her password.
7. Assign her the student role.
8. Save her information permanently in MongoDB.
9. Return a successful registration response.



========================================
General question
Create a registration endpoint that allows students to create accounts on the Student Management API using their name, email address and password.

Registered students must be stored permanently in MongoDB using Mongoose.
Registration endpoint
POST http://localhost:5000/api/auth/register

Registration requirements
- All registration fields must be provided.
- The student's name must contain at least three characters.
- The email address must have a valid format.
- Email addresses must be unique.
- Passwords must contain at least eight characters.
- Passwords must not exceed 72 bytes.
- Passwords must be hashed before storage.
- Newly registered users must automatically receive the student role.
- Students must not be allowed to assign themselves administrator privileges.
- The default profile picture should be null.
- Passwords must be excluded from registration responses.
- Registered accounts must remain available after restarting the server.


Files to create and update:
| File   | Action   | Responsibility       |
|--------|----------|----------------------|
| `.env` | Update | Store the database connection string |
| `src/config/database.ts` | Create or reuse | Connect the application to MongoDB |
| `src/types/userTypes.ts` | Create | Define the structure of a user |
| `src/models/userModel.ts` | Create | Define the Mongoose schema and model |
| `src/utils/passwordUtils.ts` | Reuse | Hash and compare passwords |
| `src/services/authService.ts` | Create | Perform registration operations |
| `src/controllers/authController.ts` | Create | Receive registration requests and send responses |
| `src/routes/authRoutes.ts` | Create | Define authentication endpoints |
| `src/server.ts` | Update | Connect MongoDB and register routes |


How the student registration process works
1. The student submits their registration details through Postman.
2. The authentication route receives the request and forwards it to the registration controller.
3. The registration controller extracts the submitted information from the request body and passes it to the registration service.
4. The registration service validates the submitted information.
5. If the information is invalid, a validation error is returned (400 Bad Request).
6. If the information is valid, the registration service searches MongoDB to determine whether the email address is already registered.
7. If the email address already exists, a conflict error is returned (409 Conflict).
8. If the email address does not exist, the registration service hashes the student's password using bcrypt.
9. The registration service uses the User Model to create a new student record containing the hashed password.
10. The new student record is saved in MongoDB.
11. The registration service returns the newly created student's information, excluding the password hash.
12. The registration controller sends a successful response (201 Created) containing a success message and the student's information.
13. Postman receives and displays the response.

| Component      | Responsibility                |
|----------------|-------------------------------|
| Postman | Sends requests and displays responses. |
| Authentication Route | Directs incoming requests to the appropriate controller. |
| Registration Controller | Receives requests, calls the service and sends HTTP responses. |
| Registration Service | Handles validation, duplicate email checks, password hashing and account creation. |
| User Model | Defines the structure of user data and provides methods for interacting with MongoDB. |
| MongoDB | Stores registered student records permanently. |


We have mongoose already installed: 
Significance:
| Method               | Responsibility     |
|----------------------|--------------------|
| `mongoose.connect()` | Connects to MongoDB |
| `User.create()` | Creates a user document |
| `User.find()` | Retrieves multiple users |
| `User.findOne()` | Retrieves one matching user |
| `User.findById()` | Retrieves a user using their ID |
| `User.findByIdAndUpdate()` | Updates a user |
| `User.findByIdAndDelete()` | Deletes a user |


=======================
LET'S BEGIN THE STUDENT REGISTRATION PROCESS:

Learning objectives
At the end of this practical task, students should be able to:
1. Explain what a database is.
2. Explain what MongoDB is.
3. Explain what Mongoose is.
4. Differentiate a document from a collection.
5. Differentiate an interface from a schema.
6. Explain what a Mongoose model is.
7. Connect an Express application to MongoDB.
8. Create a TypeScript interface for student accounts.
9. Create a Mongoose schema.
10. Create a Mongoose model.
11. Validate registration information.
12. Create reusable application errors.
13. Create a registration service.
14. Create a registration controller.
15. Create a registration route.
16. Hash passwords before storing them.
17. Prevent duplicate registrations.
18. Prevent unauthorized administrator registration.
19. Implement centralized error handling.
20. Test registration using Postman.
21. Verify saved records using MongoDB Compass.

For the Student Management API, we will use MongoDB from the beginning of the registration implementation.

COMMON MONGOOSE METHODS:
| Method     | Responsibility               |
|------------|------------------------------|
| `create()` | Creates and saves a document |
| `find()` | Retrieves matching documents |
| `findOne()` | Retrieves one matching document |
| `findById()` | Retrieves a document using its identifier |
| `exists()` | Checks whether a matching document exists |
| `updateOne()` | Updates one matching document |
| `findByIdAndUpdate()` | Finds and updates a document by ID |
| `deleteOne()` | Deletes one matching document |
| `countDocuments()` | Counts matching documents |

-------
NOTE: What is validation?
Validation is the process of checking whether supplied information satisfies the requirements of an application before that information is processed or stored.

| Field      | Problem          |
|------------|------------------|
| name       | Empty            |
| email      | Invalid format.  |
| password   | Too short        |
| department | Unsupported department |
| level.     | Unsupported academic level |
-------

-------
What is error handling?
Error handling is the process of identifying and responding to problems that occur during application execution.

Examples include:
- Missing registration information.
- Invalid email addresses.
- Duplicate accounts.
- Incorrect passwords.
- Database connection failures.
- Unauthorized access.

What is centralized error handling?
Centralized error handling is an approach where application errors are passed to a common error-handling middleware.

This helps us maintain consistent error responses across different endpoints.

| Status code | Meaning | Example          |
|-------------|---------|------------------|
| `200` | OK | Successful login |
| `201` | Created | Successful registration |
| `400` | Bad Request | Invalid registration information |
| `401` | Unauthorized | Invalid login credentials |
| `403` | Forbidden | Student attempting administrator access |
| `404` | Not Found | Requested account does not exist |
| `409` | Conflict | Email already registered |
| `500` | Internal Server Error | Unexpected server error |
-------


-------
General Question:
A school requires a registration endpoint that allows students to create accounts on its Student Management application.

Create an endpoint that receives student information, validates the supplied information, hashes the student's password and permanently saves the account in MongoDB.
Endpoint
POST http://localhost:5000/api/auth/register

Request body
{
    "name": "Lara James",
    "email": "student5@example.com",
    "password": "Lara12345!",
    "department": "Economics",
    "level": 100
}

Registration requirements
The registration endpoint should:
1. Receive the student's name.
2. Receive the student's email.
3. Receive the student's password.
4. Receive the student's department.
5. Receive the student's academic level.
6. Validate all required information.
7. Validate the email format.
8. Ensure that the password contains at least eight characters.
9. Ensure that the password does not exceed bcrypt's 72-byte input limit.
10. Check whether the email already exists.
11. Hash the supplied password.
12. Assign the student role automatically.
13. Save the account in MongoDB.
14. Prevent users from registering as administrators.
15. Return safe account information.
16. Exclude the password hash from the response.
Accepted departments
- Computer Science
- Engineering
- Accounting
- Mathematics
- Economics
Accepted academic levels
- 100
- 200
- 300
- 400
- 500
Files to create
src/config/database.ts
src/types/userTypes.ts
src/models/userModel.ts
src/utils/CustomError.ts
src/services/authService.ts
src/controllers/authController.ts
src/routes/authRoutes.ts
src/middleware/globalErrorHandler.ts

Files to modify
src/utils/passwordUtils.ts
src/server.ts
.env
package.json


STEP 1: 
File — src/types/userTypes.ts

Create a TypeScript interface named IUser that describes the structure of a registered student account.

Requirements:
| Property         | TypeScript type | Description |
|------------------|-----------------|-------------|
| `name`           | `string`| Student's full name |
| `email`         |`string`| Student's email address|
| `password`       | `string` | Hashed password |
| `role` | `"student" \| "admin"` | Account role |
| `profilePicture` |`string \| null`| Profile picture URL |
| `createdAt`      | `Date` | Account creation date |
| `updatedAt`      | `Date` | Last modification date |


Instructions
1. Create a folder named types inside src.
2. Create a file named userTypes.ts.
3. Create an interface named IUser.
4. Define all seven properties.
5. Use a union type to restrict the role to "student" or "admin".
6. Allow the profile picture to contain a string or null.
7. Export the interface.

----------
STEP 2: 
Create the user schema
File — src/models/userModel.ts

Create a Mongoose schema named userSchema using the IUser interface created in Step 1.

Database requirements:
| Field    | Mongoose type  | Validation       |
|----------|----------------|------------------|
| `name` | String | Required, minimum 3 characters, trim |
| `email` | String | Required, unique, lowercase, trim |
| `password` | String | Required, excluded from ordinary queries |
| `role` | String | Student or admin, default student |
| `profilePicture` | String | Default null |
| `createdAt` | Date | Automatically generated |
| `updatedAt` | Date | Automatically generated |


Instructions
1. Create a folder named models inside src.
2. Create a file named userModel.ts.
3. Import Mongoose and Schema.
4. Import the IUser interface.
5. Create a schema named userSchema.
6. Apply all the database validation rules.
7. Enable automatic timestamps.


Significance
We will use the model to perform database operations.
await User.create();

await User.find();

await User.findOne();

await User.findById();


---------------
We have defined how student accounts should be stored in MongoDB.

We now need to implement the business logic responsible for validating registration information and creating student accounts.

STEP 3:
Create the registration service
Lesson — What is a service?
A service contains the business logic of an application.

For example, the Student Management API has the following business rules.
- Every student must provide a name.
- Every student must provide a valid email address.
- Two students cannot register using the same email address.
- Passwords must be hashed.
- Newly registered accounts must receive the student role.
These operations belong inside the registration service.


General question
File — src/services/authService.ts
Create an asynchronous service function named registerUser that receives student registration information, validates it, hashes the password and saves the new student account in MongoDB.

We will implement this function in twelve sub-steps.

1. — Import the required dependencies
Question
File — src/services/authService.ts

Create the authentication service file and import the dependencies required to access MongoDB and hash passwords.
Instructions
1. Create a folder named services inside src.
2. Create a file named authService.ts.
3. Import the User model.
4. Import the hashPassword function created previously.


| Import.        | Responsibility             |
|----------------|----------------------------|
| `User`         | Search for and create student accounts |
| `hashPassword` | Protect passwords before storage |


2. Create the registration function
Question
File — src/services/authService.ts

Underneath the existing imports, create an asynchronous function named registerUser.

The function should receive three parameters.
| Parameter | Type     |
|-----------|----------|
| `name`    | `string` |
| `email`   | `string` |
| `password`| `string` |


3. Validate required registration fields
Question
File — src/services/authService.ts

Inside registerUser, write a conditional statement that prevents registration when:
- The name is missing.
- The email is missing.
- The password is missing.
- Any field contains an incorrect data type.
- Any field contains only spaces.


4. Validate the student's name
Question
File — src/services/authService.ts

Inside registerUser, immediately after the required-field validation, check whether the student's name contains at least three characters after removing surrounding spaces.

5. Validate the password
Question
File — src/services/authService.ts

Inside registerUser, underneath the name validation, write two conditional statements that ensure:
1. The password contains at least eight characters.
2. The password does not exceed 72 bytes.




// UPDATES to usertypes and usermodel
// UPDATED USER SCHEMA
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


USERMODEL:
// STEP 2: 
// Create the user schema
// File — src/models/userModel.ts

// Create a Mongoose schema named userSchema using the IUser interface created in Step 1.

// Database requirements:
// | Field    | Mongoose type  | Validation       |
// |----------|----------------|------------------|
// | `name` | String | Required, minimum 3 characters, trim |
// | `email` | String | Required, unique, lowercase, trim |
// | `password` | String | Required, excluded from ordinary queries |
// | `role` | String | Student or admin, default student |
// | `profilePicture` | String | Default null |
// | `createdAt` | Date | Automatically generated |
// | `updatedAt` | Date | Automatically generated |


// Instructions
// 1. Create a folder named models inside src.
// 2. Create a file named userModel.ts.
// 3. Import Mongoose and Schema.
// 4. Import the IUser interface.
// 5. Create a schema named userSchema.
// 6. Apply all the database validation rules.
// 7. Enable automatic timestamps.


// Create and export the user model
// File — src/models/userModel.ts

// Continue working in the same file.

// Create a Mongoose model named User that uses the userSchema created in Question 1.
// Instructions
// 1. Locate the closing bracket of the userSchema.
// 2. Underneath the schema, declare a variable named User.
// 3. Call mongoose.model().
// 4. Supply "User" as the model name.
// 5. Supply userSchema as the schema.
// 6. Export the model as the default export.


// STEP 2:
// 5. Import IUser from userTypes.ts.
// 6. Import IImage from userTypes.ts.
// 7. Import departments.
// 8. Import levels.


// STEP 3: 
// Create the image schema
// Question
// File — src/models/userModel.ts

// Create a Mongoose schema named imageSchema that describes the structure of an image reference stored inside a user document.
// Instructions
// 1. Open src/models/userModel.ts.
// 2. Keep the existing imports.
// 3. Create a constant named imageSchema.
// 4. Create a new instance of Schema.
// 5. Supply IImage as its TypeScript generic.
// 6. Create a field named url.
// 7. Assign it the Mongoose type String.
// 8. Make the field required.
// 9. Create a field named publicId.
// 10. Assign it the Mongoose type String.
// 11. Make the field required.
// 12. Disable automatic _id generation for the image subdocument.


// Create the conditional validation function
// Question
// File — src/models/userModel.ts

// Create a function named isStudent that determines whether the current document represents a student account.

// We will use this function to make the department and academic level compulsory for students.
// Instructions
// 1. Open src/models/userModel.ts.
// 2. Keep the existing imageSchema.
// 3. Create a regular function named isStudent.
// 4. Specify IUser as the TypeScript type of this.
// 5. Retrieve the current document's role using this.role.
// 6. Compare it with "student".
// 7. Return the Boolean result.
SOLUTION:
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
    profilePicture: string | null;
    portfolioImages: IImage[];
    resetPasswordToken: string;
    resetPasswordExpires: Date;
    sessionVersion: number;
    createdAt: Date;
    updatedAt: Date;
};



// UPDATED USER SCHEMA
// Instructions
// 1. Create a constant named userSchema.
// 2. Create a new Mongoose schema.
// 3. Supply the IUser interface as its generic.
// 4. Define the name field as a required string.
// 5. Enable trimming for name.
// 6. Define the email field as a required string.
// 7. Enable uniqueness for email.
// 8. Enable lowercase conversion.
// 9. Enable trimming.
// 10. Define the password field as a required string.
// 11. Set its select property to false.
// 12. Define role as a string.
// 13. Restrict its values using enum.
// 14. Accept only "student" and "admin".
// 15. Set its default value to "student".
// 16. Define department as a string.
// 17. Supply the departments array to its enum property.
// 18. Assign isStudent to its required property.
// 19. Define level as a number.
// 20. Supply the levels array to its enum property.
// 21. Assign isStudent to its required property.
// 22. Assign imageSchema to profilePicture.
// 23. Set its default value to null.
// 24. Define portfolioImages as an array of imageSchema.
// 25. Set its default value to an empty array.
// 26. Define resetPasswordToken as a string.
// 27. Exclude it from ordinary database queries.
// 28. Define resetPasswordExpires as a date.
// 29. Exclude it from ordinary database queries.
// 30. Define sessionVersion as a number.
// 31. Assign it a default value of 0.
// 32. Enable automatic timestamps.
SOOLUTION:
import mongoose, { Mongoose, Schema } from 'mongoose';
import { IUser, IImage, departments, levels } from '../types/userTypes.js';


const imageSchema = new Schema<IImage> (
    {
        url: {
            type: String,
            required: true
        },

        publicId: {
            type: String,
            required: true
        }
    },
    {
        id: false
    }
)

function isStudent (this: IUser){
    return this.role === "student";
};

const userSchema = new Schema<IUser>(
    {
        name: {
            type: String,
            required: true,
            minLength: 3,
            trim: true
        },
        email: {
            type: String,
            required: true,
            unique: true,
            lowercase: true,
            trim: true,
            match: /^[^\s@]+@[^\s@]+\.[^\s@]+$/
            
        },
        password: {
            type: String,
            required: true,
            select: false
        },
        role: {
            type: String,
            enum: ["student", "admin"],
            default: "student"
        },
        department: {
            type: String,
            enum: departments,
            required: isStudent
        },
        level: {
            type: Number,
            enum: levels,
            required: isStudent
        },
        profilePicture: {
            type: String,
            default: null
        },
        resetPasswordToken: {
            type: String,
            select: false
        },
        resetPasswordExpires: {
            type: Date,
            select: false
        },
        sessionVersion: {
            type: Number,
            default: 0
        }
    },
    {
        timestamps: true
    }
);


const User = mongoose.model("User", userSchema);

export default User;




====================================
NEXT STEP:
Create a custom error class
Lesson — What is a class?
A class is a blueprint used to create objects containing related properties and methods.
Example
class Student {
    name: string;

    constructor(name: string) {
        this.name = name;
    }
}

We can create an object from this class.
const student = new Student("Lara James");

What is a constructor?
A constructor is a special method that runs automatically when an instance of a class is created.

What is inheritance?
Inheritance allows a class to acquire properties and methods from another class.

In JavaScript and TypeScript, we use the extends keyword to implement inheritance.

What is the built-in Error class?
JavaScript provides an Error class that allows us to represent application errors.
throw new Error("Email is required");

The Error object contains information such as its message and stack trace.

For our application, we also want each expected application error to contain an HTTP status code.



Question
File — src/utils/CustomError.ts

Create a reusable class named CustomError that extends the built-in JavaScript Error class and accepts an error message and an HTTP status code.
Instructions
1. Open the src/utils folder.
2. Create a file named CustomError.ts.
3. Create a class named CustomError.
4. Extend the built-in Error class.
5. Create a property named statusCode.
6. Assign it the TypeScript type number.
7. Create a constructor.
8. Give the constructor two parameters.
9. Name the first parameter message.
10. Assign message the type string.
11. Name the second parameter statusCode.
12. Assign statusCode the type number.
13. Call super().
14. Supply message as the argument to super().
15. Assign the supplied status code to this.statusCode.
16. Export the class as the default export.

=========
SOLUTION:
class CustomError extends Error {

    statusCode: number;

    constructor(message: string, statusCode: number) {
        super(message);

        this.statusCode = statusCode;
    };
}

export default CustomError;
---------------------------

Code explanation
class CustomError extends Error

Creates a class that inherits the behaviour of the built-in Error class.
statusCode: number;

Declares an additional property for the HTTP status code.
super(message);

Passes the error message to the parent Error class.
this.statusCode = statusCode;

Stores the supplied HTTP status code inside the current error object.
Example usage
throw new CustomError(
    "Email is required",
    400
);

throw new CustomError(
    "Email already exists",
    409
);

throw new CustomError(
    "Access denied",
    403
);

We can now create application errors containing appropriate messages and status codes.

We will use this class when validating student passwords.

We created a function that hashes a supplied password.

Before passing user-submitted passwords to that function, we need to ensure that the passwords satisfy our application's requirements.

Our application will require:
- A minimum of eight Unicode code points.
- A maximum of 72 UTF-8 bytes.
- A value that contains more than whitespace.


Question
File — src/utils/passwordUtils.ts

Create a reusable function named validatePassword that checks whether a supplied password satisfies the application's password requirements.

Keep the original hashPassword and comparePassword functions created in Practical Task 3.
Instructions
1. Open src/utils/passwordUtils.ts.
2. Keep the existing bcrypt import.
3. Import CustomError from ./CustomError.
4. Create a function named validatePassword.
5. Give the function one parameter named password.
6. Assign the parameter the type string.
7. Check whether the supplied value is a string.
8. Check whether the password is empty or contains only whitespace.
9. Throw a 400 error if the password is missing.
10. Use Array.from(password).length to determine the number of Unicode code points.
11. Check whether the password contains fewer than eight code points.
12. Throw a 400 error if the password is too short.
13. Use Buffer.byteLength(password) to determine the UTF-8 byte size.
14. Check whether the password exceeds 72 bytes.
15. Throw a 400 error if the password exceeds 72 bytes.
16. Export the validation function.
17. Preserve the original password value without trimming it before hashing.
SOLUTION:
import CustomError from "./CustomError.js";

export function validatePassword (password: string) {
    if (typeof password !== "string" || password.trim() === "") {
        throw new CustomError("Password is missing.", 400);
    }


    if (Array.from(password).length < 8) {
        throw new CustomError("Password must contain at least 8 characters.", 400);
    }

    if (Buffer.byteLength(password) > 72) {
        throw new CustomError("Password must not exceed 72 bytes.", 400);
    };
}

=======================

Create the registration service
Lesson — What is business logic?
Business logic refers to the rules and operations that determine how an application processes information.

For example, our school requires that:
- Every student's email address must be unique.
- Every student must belong to an accepted department.
- Every student must have a valid academic level.
- Passwords must satisfy the application's password requirements.
- Students must never register themselves as administrators.
These rules represent part of the application's business logic.

We will implement them inside a service.
Task 4.9.1 — Import the registration service requirements
Question
File — src/services/authService.ts

Create the authentication service file and import the model, utility functions and application error class required for student registration.
Instructions
1. Create a folder named services inside src.
2. Create a file named authService.ts.
3. Import the User model.
4. Import the departments array.
5. Import the levels array.
6. Import the validatePassword function.
7. Import the hashPassword function.
8. Import the CustomError class.


NOTE: The registration service contains the business logic required to create an account.

However, it cannot independently receive information from Postman or return an HTTP response.

We need a controller.

========================
Create the registration controller
Lesson — Understanding req.body
The req.body property contains the information submitted in the body of an incoming HTTP request after the appropriate parsing middleware has processed it.

Consider the following request.
{
    "name": "Lara James",
    "email": "student5@example.com",
    "password": "Lara12345!",
    "department": "Economics",
    "level": 100
}

We can access the individual properties using:
req.body.name

req.body.email

req.body.password

Alternatively, we can use object destructuring.
What is object destructuring?
Object destructuring is a JavaScript feature that allows us to extract properties from an object and assign them to individual variables.
Example
const {
    name,
    email,
    password,
    department,
    level
} = req.body;

Question
File — src/controllers/authController.ts

Create an asynchronous controller named register that receives student registration information, passes the information to the registration service and returns a successful HTTP response.

Instructions
1. Open the src/controllers folder.
2. Create a file named authController.ts.
3. Import Request from Express.
4. Import Response from Express.
5. Import registerUser from authService.ts.
6. Create an asynchronous function named register.
7. Give the function two parameters.
8. Name the first parameter req.
9. Assign it the Request type.
10. Name the second parameter res.
11. Assign it the Response type.
12. Extract name from the request body.
13. Extract email.
14. Extract password.
15. Extract department.
16. Extract level.
17. Provide an empty object when the request body is missing.
18. Create a constant named user.
19. Call registerUser().
20. Supply the extracted registration information in the correct order.
21. Await the registration operation.
22. Assign the returned account information to user.
23. Set the HTTP response status to 201.
24. Return a JSON response.
25. Include the message "Registration successful".
26. Include the newly registered user.
27. Export the controller function.
Solution
File — src/controllers/authController.ts
import type {
    Request,
    Response
} from "express";

import {
    registerUser
} from "../services/authService";

export async function register(
    req: Request,
    res: Response
) {

    const {
        name,
        email,
        password,
        department,
        level
    } = req.body ?? {};

    const user = await registerUser(
        name,
        email,
        password,
        department,
        level
    );

    res.status(201).json({
        message: "Registration successful",
        user: user
    });
}

-----------
Code explanation
req.body ?? {}

The nullish coalescing operator ?? provides a fallback when req.body is null or undefined.

This prevents destructuring an absent request body from causing an unexpected error.
const user = await registerUser(...)

Passes the registration information to the service and waits for the operation to complete.
res.status(201).json()

Returns a JSON response indicating that a new resource has been created.
Why are we not using try...catch inside this controller?
Our project uses Express 5.

Express 5 forwards rejected Promises from asynchronous route handlers to the error-handling middleware.

How this leads to the creation of middleware...
The controller can receive registration information and return a response. We need to define the endpoint that will execute the controller.

-----------------
Create the registration route
Question
File — src/routes/authRoutes.ts

Create an Express router that executes the registration controller whenever a client sends a POST request to /register.
Instructions
1. Open the src/routes folder.
2. Create a file named authRoutes.ts.
3. Import Router from Express.
4. Import register from authController.ts.
5. Create a constant named router.
6. Assign the result of calling Router() to it.
7. Call router.post().
8. Supply "/register" as the first argument.
9. Supply register as the second argument.
10. Export the router as the default export.
Solution
File — src/routes/authRoutes.ts
import { Router } from "express";

import {
    register
} from "../controllers/authController";

const router = Router();

router.post("/register", register);

export default router;


The registration operation can now be connected to an endpoint.

However, our service may throw errors when an email already exists, a password is invalid or a required property is missing.

We need middleware that converts these errors into understandable HTTP responses.


-------------------------
Task - Create the global error handler
Lesson — What is error-handling middleware?
Error-handling middleware is a special Express middleware function responsible for processing application errors and returning appropriate HTTP responses.

An ordinary middleware function commonly receives three parameters.
(req, res, next)

An error-handling middleware function receives four parameters.
(error, req, res, next)

Parameter	Responsibility
error	Contains the error that occurred
req	Represents the incoming request
res	Allows us to send a response
next	Passes control to the next handler
Question
File — src/middleware/globalErrorHandler.ts

Create a centralized error-handling middleware named globalErrorHandler that processes custom application errors, MongoDB duplicate-key errors, Mongoose validation errors and unexpected application errors.
Instructions
1. Create a folder named middleware inside src.
2. Create a file named globalErrorHandler.ts.
3. Import ErrorRequestHandler from Express.
4. Import Mongoose.
5. Import CustomError.
6. Create a constant named globalErrorHandler.
7. Assign it the ErrorRequestHandler type.
8. Create a function with four parameters.
9. Name them error, req, res and next.
10. Check whether response headers have already been sent.
11. Pass the error to next if the response has already started.
12. Check whether the supplied error is an instance of CustomError.
13. Retrieve its HTTP status code.
14. Retrieve its message.
15. Return both through the appropriate HTTP response.
16. Check whether the MongoDB error code is 11000.
17. Return 409 for duplicate email errors.
18. Check whether the error is a Mongoose validation error.
19. Return 400 for invalid request information.
20. Return 500 for unexpected application errors.
21. Export the middleware.
Solution
File — src/middleware/globalErrorHandler.ts
import type {
    ErrorRequestHandler
} from "express";

import mongoose from "mongoose";

import CustomError from "../utils/CustomError";

export const globalErrorHandler:
    ErrorRequestHandler = (
        error,
        req,
        res,
        next
    ) => {

    if (res.headersSent) {
        return next(error);
    }

    if (error instanceof CustomError) {

        res.status(error.statusCode).json({
            message: error.message
        });

        return;
    }

    if (error?.code === 11000) {

        res.status(409).json({
            message: "Email already exists"
        });

        return;
    }

    if (
        error instanceof mongoose.Error.ValidationError
        || error?.status === 400
    ) {

        res.status(400).json({
            message: "Invalid request"
        });

        return;
    }

    res.status(500).json({
        message: "Internal server error"
    });
};

What is instanceof?
The instanceof operator determines whether an object belongs to a particular class or inherits from it.
error instanceof CustomError

Checks whether the error was created using our custom error class.
What is error code 11000?
MongoDB uses error code 11000 to indicate a duplicate-key error.

For our current application, this can occur when an email address violates the unique email index.



-----------------
Connect the registration route and global error handler

### Question

**File — `src/server.ts`**

Modify the existing Express server to support student registration, database connectivity and centralized error handling while retaining the existing home routes.

### Instructions

1. Open `src/server.ts`.
2. Keep the existing Express import.
3. Keep the existing dotenv configuration.
4. Keep the existing home routes import.
5. Import `connectDatabase` from `./config/database`.
6. Import `authRoutes` from `./routes/authRoutes`.
7. Import `globalErrorHandler` from `./middleware/globalErrorHandler`.
8. Import the `User` model from `./models/userModel`.
9. Keep the existing Express application initialization.
10. Keep the existing port configuration.
11. Register `express.json()` middleware.
12. Keep the existing home routes.
13. Register `authRoutes` using `app.use()`.
14. Supply `"/api/auth"` as the route prefix.
15. Supply `authRoutes` as the second argument.
16. Register the global error handler after all application routes.
17. Create an asynchronous function named `startServer`.
18. Call and await `connectDatabase()`.
19. Call and await `User.init()`.
20. Start the Express server using `app.listen()`.
21. Display a successful server startup message.
22. Call `startServer()`.
23. Handle any startup errors.

### Complete solution

File — `src/server.ts`

import "dotenv/config";

import express from "express";

import { connectDatabase } from "./config/database";

import homeRoutes from "./routes/homeRoutes";

import authRoutes from "./routes/authRoutes";

import { globalErrorHandler }
    from "./middleware/globalErrorHandler";

import User from "./models/userModel";

// Initialize Express
const app = express();

// Port configuration
const PORT = Number(process.env.PORT) || 5000;

// Middleware
app.use(express.json());

// Routes
app.use("/", homeRoutes);

app.use("/api/auth", authRoutes);

// Global error handler
app.use(globalErrorHandler);

// Start server
async function startServer() {

    await connectDatabase();

    await User.init();

    app.listen(PORT, () => {
        console.log(
            `Server running on port ${PORT}`
        );
    });
}

startServer().catch((error) => {

    console.error("Server startup failed:", error);

    process.exit(1);
});


## Updated project structure
student-management-api/
├── node_modules/
├── src/
│   ├── config/
│   │   └── database.ts
│   ├── controllers/
│   │   ├── authController.ts
│   │   └── homeController.ts
│   ├── middleware/
│   │   └── globalErrorHandler.ts
│   ├── models/
│   │   └── userModel.ts
│   ├── routes/
│   │   ├── authRoutes.ts
│   │   └── homeRoutes.ts
│   ├── services/
│   │   └── authService.ts
│   ├── types/
│   │   └── userTypes.ts
│   ├── utils/
│   │   ├── CustomError.ts
│   │   └── passwordUtils.ts
│   ├── practice.ts
│   └── server.ts
├── .env
├── .env.example
├── .gitignore
├── package.json
├── package-lock.json
└── tsconfig.json


**For all subsequent practical tasks, we will maintain this structure.** Whenever we need to register a new route or application-level middleware, we will modify `src/server.ts` directly.



