import { emailConfig } from "../config/email.js";

//  sendemail function
export async function sendEmail (
    email: string,
    subject: string,
    textContent: string
): Promise<void> {
    // Retrieve email configuration using destructuring
    const {endpoint, key, sender} = emailConfig;

    // now, we weant to validate our email configuration
    if (!key || !sender.name || !sender.email) {
        throw new Error ("Check the three Brevo settings in .env");
    }

    // This is the request to Brevo
    const response = await fetch(endpoint, {
        method: "POST",
        headers: {
            "api-key": key,
            "Content-Type": "application.json"
        },

        body: JSON.stringify(
            {
            sender,
            to: [{ email }],
            subject,
            textContent 
        }),

        // set timeout
        signal: AbortSignal.timeout(10000)
 });

//  Check whether the request was successful
if (!response.ok) {
    throw new Error(`Brevo returned HTTP ${response.status}`);
}

    // confirmation message to confirm when Brevo accepts the request
    console.log("Brevo accepted the welcome email.");

};


// send welcome email fucntion
export async function sendWelcomeEmail (name: string, email:string) {
 const subject = "Welcome to Student Management";
 const textContent = `Hello ${name},
Your student account is ready.

Log in to upload your profile picture and add images to your portfolio.

Student Management Team.`;

await sendEmail(email, subject, textContent);

};








// Create an asynchronous function named sendEmail that sends a transactional email through Brevo.
// Function requirements

// | Parameter.    | Type     | Description               |
// |---------------|----------|---------------------------|
// | `email`       | `string` | Recipient's email address |
// | `subject`     | `string` | Email subject             |
// | `textContent` | `string` | Email message             |


// Instructions
// 1. Open the services folder.
// 2. Create emailService.ts.
// 3. Import emailConfig from ../config/email.js.
// 4. Create an asynchronous function named sendEmail.
// 5. Export the function.
// 6. Create three parameters named email, subject and textContent.
// 7. Assign each parameter the type string.
// 8. Specify Promise<void> as the return type.
// 9. Retrieve endpoint, key and sender from emailConfig.
// 10. Check whether the API key exists.
// 11. Check whether the sender's name exists.
// 12. Check whether the sender's email exists.
// 13. Throw an error if any required configuration is missing.
// 14. Create a constant named response.
// 15. Call fetch().
// 16. Supply the Brevo endpoint as the first argument.
// 17. Supply a configuration object as the second argument.
// 18. Specify POST as the HTTP method.
// 19. Create a headers object.
// 20. Supply the API key through the "api-key" header.
// 21. Specify "application/json" as the content type.
// 22. Create the request body.
// 23. Include the sender.
// 24. Create a to array containing the recipient's email.
// 25. Include the subject.
// 26. Include the email content.
// 27. Convert the request body to JSON using JSON.stringify().
// 28. Set a timeout of ten seconds.
// 29. Await the operation.
// 30. Check whether the response was successful.
// 31. Throw an error if the request failed.
// 32. Display a confirmation message when Brevo accepts the request.





// ================
// Create an asynchronous function named sendWelcomeEmail that sends a personalized welcome email to a newly registered student.
// Instructions
// 1. Open src/services/emailService.ts.
// 2. Retain the existing sendEmail function.
// 3. Underneath it, create an asynchronous function named sendWelcomeEmail.
// 4. Export the function.
// 5. Create a parameter named name.
// 6. Create another parameter named email.
// 7. Assign both parameters the type string.
// 8. Create a constant named subject.
// 9. Assign "Welcome to Student Management" to it.
// 10. Create a constant named textContent.
// 11. Use a template literal to create the email message.
// 12. Include the student's name using string interpolation.
// 13. Inform the student that their account has been created.
// 14. Inform the student that they can upload their profile picture and portfolio images.
// 15. Call sendEmail().
// 16. Supply the recipient's email as the first argument.
// 17. Supply the subject as the second argument.
// 18. Supply the email content as the third argument.
// 19. Await the operation.