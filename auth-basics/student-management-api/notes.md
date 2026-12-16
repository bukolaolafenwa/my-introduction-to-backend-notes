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
Question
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