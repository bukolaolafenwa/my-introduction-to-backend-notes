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