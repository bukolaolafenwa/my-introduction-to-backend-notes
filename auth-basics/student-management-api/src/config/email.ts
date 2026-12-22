export const emailConfig  = {
    endpoint: "https://api.brevo.com/v3/smtp/email",
    key: process.env.BREVO_API_KEY,
    sender: {
        name: process.env.BREVO_SENDER_NAME,
        email: process.env.EMAIL_FROM

    }

};



// Create an exported configuration object named emailConfig containing the Brevo transactional email endpoint, API key and sender information.
// Instructions
// 1. Open the config folder inside src.
// 2. Create a file named email.ts.
// 3. Create a constant named emailConfig.
// 4. Export the constant.
// 5. Assign an object to the constant.
// 6. Create a property named endpoint.
// 7. Assign the Brevo transactional email endpoint to it.
// 8. Create a property named key.
// 9. Retrieve BREVO_API_KEY using process.env.
// 10. Create a nested object named sender.
// 11. Create a property named name inside sender.
// 12. Retrieve BREVO_SENDER_NAME.
// 13. Create another property named email.
// 14. Retrieve EMAIL_FROM.
// 15. Save the file.