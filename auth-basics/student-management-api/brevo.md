BREVO EMAIL INTEGRATION
Sending automatic welcome emails after student registration

===============================
Introduction to Email Integration
In our previous practical lessons, we successfully implemented student registration, authentication, role-based authorization and single and multiple image uploads.

Currently, when a student registers successfully, our application returns a response similar to the following.
{
    "message": "Registration successful",
    "user": {
        "name": "Amina Bello",
        "email": "amina@example.com",
        "role": "student",
        "department": "Engineering",
        "level": 200
    }
}

However, the student does not receive any email confirming their registration.

How can we automatically send a personalized welcome email whenever a student creates an account?

We will achieve this using Brevo.

===============================

What is Brevo?
Brevo is a communication platform that provides services for sending emails, managing contacts and automating communication.
What is a transactional email?
A transactional email is an automated email triggered by a specific event or user action within an application.

Examples include:
- Welcome emails.
- Password reset emails.
- Email verification messages.
- Payment receipts.
- Order confirmations.
- Login notifications.
What is an API key?
An API key is a credential that enables an application to authenticate requests to an external service.
Our Student Management API will use a Brevo API key to communicate with Brevo.


What is an external API?
An external API is an interface provided by another application or service that allows our application to access its functionality.

Previously, we used Postman to communicate with our Express API.

Today, our Express API will communicate with another API belonging to Brevo.

================================
How our application will work
### Student Registration and Welcome Email Workflow

1. Student submits registration information.
2. Express registration route.
3. Registration controller.
4. Registration service.
5. Validate student information.
6. Hash password.
7. Save student in MongoDB.
8. Call welcome email function.
9. Send HTTP request to Brevo.
10. Request accepted?
    - Yes: Brevo processes email delivery.
    - No: Log email error.
11. Return registration success.

Note: Registration remains successful even if the welcome email fails because the student's information has already been saved in MongoDB.


========================
FILES TO BE USED:
| File                           | Action       |
|--------------------------------|--------------|
| `.env`                         | Update       |
| `src/config/email.ts`          | Create       |
| `src/services/emailService.ts` | Create       |
| `src/services/authService.ts`  | Update       |


=========================
Configure Brevo environment variables
Question
File — .env

Configure the environment variables required to authenticate the Student Management API with Brevo and identify the sender of outgoing emails.
Instructions
1. Open your Brevo account.
2. Configure and verify your sender.
3. Generate an API key with permission to send transactional emails.
4. Copy the generated API key.
5. Open the existing .env file in student-management-api.
6. Retain all existing environment variables.
7. Create a variable named BREVO_API_KEY.
8. Assign the generated API key to it.
9. Create a variable named EMAIL_FROM.
10. Assign your verified sender's email address.
11. Create a variable named BREVO_SENDER_NAME.
12. Assign "Student Management API" as the sender's name.
13. Save the file.
Brevo requires the relevant credentials and sender configuration before sending transactional emails. Brevo API Documentation
Solution
File — .env
BREVO_API_KEY=your_private_brevo_api_key

EMAIL_FROM=your_verified_sender_email

BREVO_SENDER_NAME="Student Management API"

Explanation
| Environment variable| Responsibility                            |
|---------------------|-------------------------------------------|
| `BREVO_API_KEY`.    | Authenticates your application with Brevo |
| `EMAIL_FROM`        | Identifies the sender's email address     |
| `BREVO_SENDER_NAME` | Determines the sender's display name      |



===============================
How this task leads to the next
Our credentials are now available through environment variables. We need a configuration file that allows our email service to access them.
Task — Create the email configuration
Question
New file — src/config/email.ts

Create an exported configuration object named emailConfig containing the Brevo transactional email endpoint, API key and sender information.
Instructions
1. Open the config folder inside src.
2. Create a file named email.ts.
3. Create a constant named emailConfig.
4. Export the constant.
5. Assign an object to the constant.
6. Create a property named endpoint.
7. Assign the Brevo transactional email endpoint to it.
8. Create a property named key.
9. Retrieve BREVO_API_KEY using process.env.
10. Create a nested object named sender.
11. Create a property named name inside sender.
12. Retrieve BREVO_SENDER_NAME.
13. Create another property named email.
14. Retrieve EMAIL_FROM.
15. Save the file.


HOW TO OBTAIN BREVO ENDPONIT LINK/URL:
You can find the endpoint in Brevo's official API documentation. This is also a good opportunity to teach your students how to read third-party API documentation and discover endpoints independently.
Practical Task — Locate the Brevo transactional email endpoint
Step 1 — Visit Brevo's developer documentation
Open your browser and visit:

https://developers.brevo.com
Step 2 — Locate the API Reference
1. Locate the navigation menu at the top of the page.
2. Click API Reference.
3. Locate the search bar.
4. Search for Send a transactional email.
5. Select Send a transactional email.
Alternatively, open the exact documentation page directly.

Brevo — Send a transactional email API Reference
Step 3 — Identify the endpoint
On the documentation page, you will see the following HTTP method and endpoint.
POST /v3/smtp/email

This is the endpoint responsible for sending transactional emails. Brevo API Documentation
Step 4 — Locate the complete URL
For an easier classroom demonstration, open the following guide.

Brevo — Send a transactional email guide
1. Scroll to Send a message with static content.
2. Locate the Request section.
3. Select the cURL example if necessary.
4. Locate the following lines in the code example.
curl --request POST \
     --url https://api.brevo.com/v3/smtp/email

You can find the complete endpoint in this example. Brevo API Documentation
Step 5 — Explain the endpoint to your students
Component	Value
HTTP method	POST
Base URL	https://api.brevo.com
API version	/v3
Resource path	/smtp/email
Complete endpoint	https://api.brevo.com/v3/smtp/email


====================
How this task leads to the next
We have configured the information required to communicate with Brevo.

We will now create a reusable function that sends emails.
===========================
Create a reusable email service
What is fetch()?
fetch() is a JavaScript function used to send HTTP requests and receive responses from servers or external APIs.

For example:
const response = await fetch(url);

We can also specify the HTTP method, headers and request body.


Question
New file — src/services/emailService.ts
Create an asynchronous function named sendEmail that sends a transactional email through Brevo.
Function requirements

| Parameter.    | Type     | Description               |
|---------------|----------|---------------------------|
| `email`       | `string` | Recipient's email address |
| `subject`     | `string` | Email subject             |
| `textContent` | `string` | Email message             |


Instructions
1. Open the services folder.
2. Create emailService.ts.
3. Import emailConfig from ../config/email.js.
4. Create an asynchronous function named sendEmail.
5. Export the function.
6. Create three parameters named email, subject and textContent.
7. Assign each parameter the type string.
8. Specify Promise<void> as the return type.
9. Retrieve endpoint, key and sender from emailConfig.
10. Check whether the API key exists.
11. Check whether the sender's name exists.
12. Check whether the sender's email exists.
13. Throw an error if any required configuration is missing.
14. Create a constant named response.
15. Call fetch().
16. Supply the Brevo endpoint as the first argument.
17. Supply a configuration object as the second argument.
18. Specify POST as the HTTP method.
19. Create a headers object.
20. Supply the API key through the "api-key" header.
21. Specify "application/json" as the content type.
22. Create the request body.
23. Include the sender.
24. Create a to array containing the recipient's email.
25. Include the subject.
26. Include the email content.
27. Convert the request body to JSON using JSON.stringify().
28. Set a timeout of ten seconds.
29. Await the operation.
30. Check whether the response was successful.
31. Throw an error if the request failed.
32. Display a confirmation message when Brevo accepts the request.

===============

Understanding the code
1. Object destructuring
const { endpoint, key, sender } = emailConfig;

Retrieves individual properties from the configuration object.

----
2. Request method
method: "POST"

We are submitting information to Brevo to initiate an email.

-----
3. Request headers
headers: {
    "api-key": key,
    "Content-Type": "application/json"
}

The API key authenticates the request, while the content type describes the format of the request body.

-----
4. Recipient information
to: [
    { email }
]

The to property contains an array of recipients.
------
5. JSON.stringify()
JSON.stringify()

Converts a JavaScript value into a JSON string suitable for transmission in our HTTP request.

------
6. Request timeout
signal: AbortSignal.timeout(10000)

Stops the request if it takes longer than ten seconds.
------

7. Response validation
if (!response.ok)
Determines whether Brevo returned an unsuccessful HTTP status code.

The fetch() function can receive an unsuccessful HTTP response without automatically throwing an error.

===================
How this task leads to the next
Our application can now send an email containing any supplied subject and message.

We will reuse this function to create a personalized welcome email.
===================
Automatic Welcome Emails
Task — Create the welcome email function
Question
File — src/services/emailService.ts

Create an asynchronous function named sendWelcomeEmail that sends a personalized welcome email to a newly registered student.
Instructions
1. Open src/services/emailService.ts.
2. Retain the existing sendEmail function.
3. Underneath it, create an asynchronous function named sendWelcomeEmail.
4. Export the function.
5. Create a parameter named name.
6. Create another parameter named email.
7. Assign both parameters the type string.
8. Create a constant named subject.
9. Assign "Welcome to Student Management" to it.
10. Create a constant named textContent.
11. Use a template literal to create the email message.
12. Include the student's name using string interpolation.
13. Inform the student that their account has been created.
14. Inform the student that they can upload their profile picture and portfolio images.
15. Call sendEmail().
16. Supply the recipient's email as the first argument.
17. Supply the subject as the second argument.
18. Supply the email content as the third argument.
19. Await the operation.


========================
How this task leads to the next
The welcome email function is ready.

However, it will only execute when another part of the application calls it.

We must integrate it into the existing student registration service.
========================

Integrate welcome emails into student registration
Question
Existing file — src/services/authService.ts

Update the existing registerUser function to automatically send a personalized welcome email after successfully creating a student's account in MongoDB.

An unsuccessful email request should allow the completed registration to remain successful.
Instructions
1. Open src/services/authService.ts.
2. Import sendWelcomeEmail from ./emailService.js.
3. Locate the existing registerUser function.
4. Retain all existing registration validations.
5. Retain the duplicate email check.
6. Retain the password hashing operation.
7. Locate the User.create() operation.
8. Wait for MongoDB to create the student account.
9. Underneath the account creation operation, create a try block.
10. Call sendWelcomeEmail().
11. Retrieve the newly registered student's name using user.name.
12. Retrieve their email address using user.email.
13. Supply both values to sendWelcomeEmail().
14. Await the email operation.
15. Create a catch block.
16. Log a warning if email delivery cannot be confirmed.
17. Retain the existing return statement.
18. Retain the existing loginUser function.
-----------

Why are we using a separate try-catch block?
Imagine the following sequence.
1. A student submits valid registration information.
2. MongoDB successfully creates their account.
3. Brevo becomes temporarily unavailable.
4. The welcome email request fails.
The student already has an account.

Returning a failed registration response could cause the student to attempt registration again and encounter a duplicate email error.

The separate try...catch allows us to handle email failures independently.
----------


=====================================
Test welcome email delivery using Postman
Duration — 12 minutes
Question
Using Postman, register a new student and confirm that the Student Management API automatically sends a personalized welcome email through Brevo.
Step 1 — Check TypeScript
npm run typecheck

Step 2 — Start your development server
npm run dev

Step 3 — Register a new student
Method: POST
http://localhost:3000/api/auth/register

Authorization: No Auth

Body → raw → JSON
{
    "name": "Amina Bello",
    "email": "your-accessible-email@example.com",
    "password": "Creative2026!",
    "department": "Engineering",
    "level": 200
}

Replace the example email with an accessible email address that has not previously been registered in your database.
Step 4 — Confirm successful registration
Expected status
201 Created

Example response
{
    "message": "Registration successful",
    "user": {
        "id": "675abc123456789012345678",
        "name": "Amina Bello",
        "email": "your-accessible-email@example.com",
        "role": "student",
        "department": "Engineering",
        "level": 200
    }
}

Step 5 — Check the terminal
Expected output when Brevo accepts the request:
Brevo accepted the welcome email.

Step 6 — Confirm email delivery
1. Open the recipient's email account.
2. Check the inbox.
3. Check the spam folder.
4. Confirm that the email subject is correct.
5. Confirm that the email contains the student's name.
6. Check Brevo's transactional logs if the message has not arrived.
Brevo's transactional logs record email events, including sending and delivery, and can help diagnose delivery problems.
