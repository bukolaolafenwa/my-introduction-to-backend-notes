class CustomError extends Error {

    statusCode: number;

    constructor(message: string, statusCode: number) {
        super(message);

        this.statusCode = statusCode;
    };
}

export default CustomError;

// Code explanation
// class CustomError extends Error
// Creates a class that inherits the behaviour of the built-in Error class.

// statusCode: number;
// Declares an additional property for the HTTP status code.

// super(message);\
// Passes the error message to the parent Error class.

// this.statusCode = statusCode;
// Stores the supplied HTTP status code inside the current error object.
// Example usage
// throw new CustomError(
//     "Email is required",
//     400
// );

// throw new CustomError(
//     "Email already exists",
//     409
// );

// throw new CustomError(
//     "Access denied",
//     403
// );




// Question
// File — src/utils/CustomError.ts

// Create a reusable class named CustomError that extends the built-in JavaScript Error class and accepts an error message and an HTTP status code.
// Instructions
// 1. Open the src/utils folder.
// 2. Create a file named CustomError.ts.
// 3. Create a class named CustomError.
// 4. Extend the built-in Error class.
// 5. Create a property named statusCode.
// 6. Assign it the TypeScript type number.
// 7. Create a constructor.
// 8. Give the constructor two parameters.
// 9. Name the first parameter message.
// 10. Assign message the type string.
// 11. Name the second parameter statusCode.
// 12. Assign statusCode the type number.
// 13. Call super().
// 14. Supply message as the argument to super().
// 15. Assign the supplied status code to this.statusCode.
// 16. Export the class as the default export.

// Code explanation
// class CustomError extends Error

// Creates a class that inherits the behaviour of the built-in Error class.
// statusCode: number;

// Declares an additional property for the HTTP status code.
// super(message);

// Passes the error message to the parent Error class.
// this.statusCode = statusCode;

// Stores the supplied HTTP status code inside the current error object.
// Example usage
// throw new CustomError(
//     "Email is required",
//     400
// );

// throw new CustomError(
//     "Email already exists",
//     409
// );

// throw new CustomError(
//     "Access denied",
//     403
// );