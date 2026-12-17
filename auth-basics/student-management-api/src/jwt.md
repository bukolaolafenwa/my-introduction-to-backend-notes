Introduction to JSON Web Tokens (JWT)

Introduction
In Practical Task 4, we successfully learned how to:
- Connect our Express application to MongoDB.
- Create TypeScript interfaces.
- Create Mongoose schemas and models.
- Validate student registration information.
- Hash passwords using bcrypt.
- Prevent duplicate registration.
- Save student information in MongoDB.
- Create services, controllers and routes.
- Implement centralized error handling.
- Test registration using Postman.
A student can now successfully register an account on our Student Management API.

However, registration introduces another challenge.

Consider the following scenario.

Dami Father Figure successfully registers an account using the following information.
{
    "name": "Dami Father Figure",
    "email": "fatherfigure@example.com",
    "password": "Lara12345!",
    "department": "Economics",
    "level": 100
}

The following day, Dami returns to the application and logs in successfully.

He wants to perform the following operations:
1. View his profile.
2. Upload his profile picture.
3. Update his personal information.
4. Upload his portfolio images.
5. Access other protected resources.
How will the backend identify him whenever he performs any of these operations?

Should he be required to enter his email and password every time he sends a request?

We need a mechanism that allows the application to identify an authenticated user across multiple HTTP requests.

This introduces JSON Web Tokens (JWTs).

Learning objectives
At the end of Practical Tasks 5 and 6, students should be able to:
1. Explain what a token is.
2. Explain what a JSON Web Token is.
3. Explain why JWTs are used in authentication.
4. Explain the stateless nature of HTTP.
5. Identify the three components of a signed JWT.
6. Differentiate a JWT header, payload and signature.
7. Explain what JWT claims are.
8. Explain the purpose of a JWT secret.
9. Generate a secure JWT secret.
10. Store a JWT secret using environment variables.
11. Install and configure the jsonwebtoken package.
12. Generate a JWT using jwt.sign().
13. Verify a JWT using jwt.verify().
14. Differentiate token decoding from token verification.
15. Configure token expiration.
16. Test valid, modified and expired tokens.
17. Explain how a JWT is supplied through an HTTP request.
18. Create reusable token utility functions.
Lesson 5.1 — What is a token?
A token is a value issued by a system that can be presented later as evidence of a previously completed operation or granted permission.
Real-life example
Imagine attending a paid conference.

At the entrance:
1. You provide your registration information.
2. An official confirms your payment.
3. The official gives you an access card.
4. You present the access card whenever you enter a restricted section of the conference.
You do not need to provide your payment information every time you enter a different section.

The access card provides evidence that you have already completed the registration and verification process.

A similar concept applies to authentication tokens.
| Conference system | Authentication system |
|---------------|----------------------|
| Attendee      | User |
| Registration information | Login credentials |
| Conference official | Backend server |
| Access card | Authentication token |
| Restricted section | Protected endpoint |
| Expired access card | Expired token |
| Access card inspection | Token verification |

Understanding the stateless nature of HTTP
What does stateless mean?
Stateless means that each HTTP request is treated as an independent request.

The HTTP protocol does not automatically remember the user who made a previous request.

Consider the following requests.
Request 1 — Login
POST /api/auth/login

{
    "email": "student5@example.com",
    "password": "Lara12345!"
}

The application verifies the credentials and successfully authenticates Dami.
Request 2 — Retrieve profile
GET /api/students/profile

How will the server determine that the second request belongs to him?
Request 3 — Upload profile picture
PATCH /api/students/profile-picture

How will the server determine whose profile picture should be updated?

The application needs additional information to associate each request with an authenticated user.

Authentication tokens provide one way of achieving this.

What is a JSON Web Token?
JWT stands for JSON Web Token.

A JSON Web Token is a compact, standardized format for transmitting a collection of claims between parties.

In an authentication system, a signed JWT can be issued by a server after a user successfully logs in.

The client can subsequently present that token when accessing protected resources.

The server verifies the token before processing the request.

What does JWT stand for?
Letter	Meaning
J	JSON
W	Web
T	Token
What is JSON?
JSON stands for JavaScript Object Notation.

It is a text-based format used to represent and exchange structured information.
Example
{
    "id": "507f1f77bcf86cd799439011",
    "email": "student5@example.com",
    "sessionVersion": 0
}

This information can form part of a JWT payload.

Why do we need JWTs?
JWTs allow our application to:
1. Identify previously authenticated users.
2. Reduce the need to repeatedly submit login credentials.
3. Protect endpoints from unauthenticated access.
4. Support authorization.
5. Detect modifications to signed token information.
6. Limit access through token expiration.
7. Authenticate requests from frontend applications, mobile applications and Postman.

How does JWT authentication work?
Consider a registered student attempting to log in.
Step 1 — The student submits login credentials
{
    "email": "student5@example.com",
    "password": "Lara12345!"
}

Step 2 — The server retrieves the student's account
const user = await User.findOne({
    email: cleanEmail
}).select("+password");

Step 3 — The server compares passwords
Remember the function we created in Practical Task 3.3.
const isMatch = await comparePassword(
    password,
    user.password
);

Step 4 — The server generates a JWT
If the supplied password is correct, the server generates a token.
const token = generateToken(
    user._id.toString(),
    user.email,
    user.sessionVersion
);

We will create the generateToken() function in Practical Task 6.
Step 5 — The server returns the token
{
    "message": "Login successful",
    "token": "GENERATED_JSON_WEB_TOKEN",
    "role": "student"
}

Step 6 — The student requests a protected resource
GET /api/students/profile

The client includes the token in the request's authorization header.
Authorization: Bearer GENERATED_JSON_WEB_TOKEN

Step 7 — The server verifies the token
const decoded = verifyToken(token);

Step 8 — The server retrieves the authenticated student
const user = await User.findById(decoded.id);

The server also checks that the account still exists and that its session version matches the token.
Step 9 — The server returns the requested resource
{
    "student": {
        "name": "Lara James",
        "email": "student5@example.com",
        "department": "Economics",
        "level": 100,
        "role": "student"
    }
}


Lesson 5.6 — Understanding the structure of a JWT
A signed JWT commonly consists of three components separated by full stops.
HEADER.PAYLOAD.SIGNATURE

An abbreviated example looks like this.
eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpZCI6IjUwN2YxZiJ9.signature

This is an illustration of the structure, rather than a usable authentication credential.
Component	Responsibility
Header	    Describes the token type and signing algorithm
Payload	    Contains claims about the user or token
Signature	Allows the server to verify the integrity and authenticity of the signed information


What is a JWT header?
The header is the first component of a signed JWT.
It contains metadata describing the token.

A typical JWT header looks like this when decoded.
{
    "alg": "HS256",
    "typ": "JWT"
}

Understanding the properties
Property	Meaning
alg	       Algorithm used to sign the token
typ	       Type of token
HS256	   HMAC using SHA-256
JWT	       JSON Web Token

What is HS256?
HS256 is a signing algorithm that uses HMAC with the SHA-256 hash function.

It uses a shared secret key to generate and verify the token's authentication signature.

In our project, the backend will use HS256.

The verification function will explicitly restrict accepted tokens to this algorithm.
Lesson 5.8 — What is a JWT payload?
The payload is the second component of a JWT.

It contains information known as claims.

Consider the following payload.
{
    "id": "507f1f77bcf86cd799439011",
    "email": "student5@example.com",
    "sessionVersion": 0,
    "iat": 1800000000,
    "exp": 1800003600
}

Understanding the payload
Property	      Meaning
id	            Student's MongoDB identifier
email	        Student's email address
sessionVersion	Student's session version when the token was generated
iat	             Time the token was issued
exp	              Time the token expires

The payload contains information that the application can use after verifying the token.


Lesson 5.9 — What are JWT claims?
Claims are individual statements contained inside a JWT payload.

For example:
{
    "email": "student5@example.com"
}

The email property represents a claim about the user's email address.

There are three general categories of JWT claims.
1. Registered claims

Registered claims are standardized claim names defined by the JWT specification.

Claim	Full meaning	Purpose
iss	      Issuer	Identifies who issued the token
sub	      Subject	Identifies the subject of the token
aud	     Audience	Identifies the intended recipient
exp	    Expiration time	Determines when the token expires
nbf	    Not before	Determines when the token becomes valid
iat	      Issued at	Indicates when the token was generated
jti	      JWT ID	Provides a token identifier

2. Public claims
Public claims are claim names defined for shared use and designed to avoid naming conflicts.

3. Private claims
Private claims are custom claims agreed upon by the applications exchanging the token. 

In our project, we will use the following custom claims.
{
    "id": "507f1f77bcf86cd799439011",
    "email": "student5@example.com",
    "sessionVersion": 0
}

Important question — Should we include the password inside a JWT?
No.

The following payload would be inappropriate.
{
    "email": "student5@example.com",
    "password": "Lara12345!"
}

We should also avoid including:
- Password hashes.
- JWT secrets.
- Database credentials.
- Password recovery tokens.
- API secrets.
- Sensitive personal information.
Why?
The signed JWTs we are creating contain encoded information that anyone possessing the token can decode.

Signing protects the integrity of the token. It does not provide confidentiality.
Lesson 5.10 — What is a JWT signature?
The signature is the third component of a signed JWT.

It allows the receiving application to verify whether the signed header and payload have been modified.

When using HS256, the signature is generated using:
1. The encoded header.
2. The encoded payload.
3. The server's secret key.
4. The HMAC-SHA256 algorithm.
Conceptually, the operation looks like this.
HMAC-SHA256(
    encodedHeader + "." + encodedPayload,
    secretKey
)

The resulting value is encoded and included as the third component of the JWT.
Practical example
Imagine the server generates a token containing Lara's identifier.
{
    "id": "507f1f77bcf86cd799439011",
    "sessionVersion": 0
}

Someone modifies the identifier inside the payload.

The modified payload will no longer correspond to the original signature.

When the server verifies the token using its secret key, the verification will fail.

This is why token verification is essential.
Lesson 5.11 — What is encoding?
Encoding is the process of converting information into another representation so that it can be stored or transmitted conveniently.

JWTs use a form of encoding called Base64URL.

Base64URL allows the token components to be represented using URL-friendly characters.
Important differences
Encoding	  Hashing	      Encryption
Changes the representation of information	Produces a one-way derived value	Protects information using an encryption key
Can be decoded	Designed to resist reversal	Can be decrypted with the appropriate key
Example — Base64URL	Example — bcrypt	Example — AES
Used in JWT representation	Used for password storage	Used for confidential information
Revision question
If someone decodes a JWT, does that mean they have successfully authenticated themselves?
Answer
No.

Decoding allows someone to read the token's information.

Verification determines whether the signed information can be trusted under the server's validation rules.
Lesson 5.12 — What is a JWT secret?
A JWT secret is a private, unpredictable value used by the server to sign and verify tokens when using a symmetric signing algorithm such as HS256.

For example:
JWT_SECRET=YOUR_PRIVATE_RANDOM_SECRET

The server uses this value when generating tokens.
jwt.sign(payload, secret);

The server also uses the same value when verifying tokens.
jwt.verify(token, secret);

Why must the JWT secret remain private?
Anyone who obtains the shared signing secret may be able to generate tokens that the application accepts.

Therefore, the secret should:
- Be generated using a cryptographically secure random generator.
- Be sufficiently long and unpredictable.
- Remain on the backend.
- Be stored in a private environment configuration.
- Be excluded from GitHub.
- Never be returned inside an API response.
JWT security recommendations specifically emphasize strong cryptographic keys and verification of permitted algorithms. rfc-editor.org
Examples of weak JWT secrets
JWT_SECRET=123456

JWT_SECRET=password

JWT_SECRET=mysecret

JWT_SECRET=studentmanagement

These values are predictable.

We will generate our JWT secret using Node.js's built-in crypto module.
Lesson 5.13 — What is the Node.js crypto module?
The crypto module is a built-in Node.js module that provides cryptographic operations.

It allows developers to:
- Generate secure random values.
- Generate password recovery tokens.
- Create cryptographic hashes.
- Perform encryption-related operations.
We do not need to install the crypto module using npm.

We can import it directly.
import { randomBytes } from "node:crypto";

What is randomBytes()?
randomBytes() is a function that generates cryptographically strong random bytes.
Example
const secret = randomBytes(32);

This generates 32 random bytes.

Since one byte contains eight bits:
\[
32 \times 8 = 256\text{ bits}
\]
We can convert those bytes into hexadecimal text.
const secret = randomBytes(32).toString("hex");

Each byte produces two hexadecimal characters.
\[
32 \times 2 = 64\text{ characters}
\]
Therefore, our application will use a randomly generated secret represented by 64 hexadecimal characters.

==== We have installed the JSON Web Token package, generated a secure JWT secret, and stored the JWT secret in an environment variable. 

--------------
Test the JWT environment variable
Question
File — src/practice.ts

Using the dotenv package and process.env, confirm that the JWT secret stored inside .env is available to the application.

Display whether the secret exists and its length without displaying the actual secret.
Instructions
1. Open src/practice.ts.
2. Remove the previous password practice exercise from this file.
3. Keep src/utils/passwordUtils.ts unchanged.
4. Import "dotenv/config".
5. Create a constant named secret.
6. Retrieve JWT_SECRET using process.env.
7. Assign the retrieved value to secret.
8. Call console.log().
9. Supply "JWT secret available:" as the first argument.
10. Convert secret to a Boolean using Boolean().
11. Supply the Boolean result as the second argument.
12. Create another console.log() statement.
13. Supply "JWT secret length:" as the first argument.
14. Retrieve the length of the secret using optional chaining.
15. Supply the length as the second argument.
16. Save the file.
17. Execute the practice script.


========================
Practical Task 6 — General question
Create reusable JWT utility functions that allow the Student Management API to generate and verify authentication tokens.
Files to create
src/utils/tokenUtils.ts

Files to modify
src/practice.ts

Required functions
| Function | Parameters | Responsibility |
|-----------|------------|---------------|
| `generateToken` | `id`, `email`, `sessionVersion` | Generate a signed JWT |
| `verifyToken` | `token` | Verify a supplied JWT |


Task 6.1 — Create the token utility file
Question
File — src/utils/tokenUtils.ts

Create a reusable utility file that will contain the functions responsible for generating and verifying JSON Web Tokens.
Instructions
1. Open the student-management-api project.
2. Open the src folder.
3. Locate the existing utils folder.
4. Keep passwordUtils.ts.
5. Keep CustomError.ts.
6. Create a new TypeScript file.
7. Name the file tokenUtils.ts.
8. Import "dotenv/config".
9. Import jwt from "jsonwebtoken".
10. Save the file.




======================
Create JWT utility functions
Introduction
In Practical Task 3, we created a utility file named:
src/utils/passwordUtils.ts

This file contains our reusable password functions.

We will apply the same approach to token-related operations by creating:
src/utils/tokenUtils.ts

This file will contain two functions.
Function	Responsibility
generateToken()	Generates a JWT after successful login
verifyToken()	Verifies a JWT supplied during a protected request
Lesson 6.1 — What is token generation?
Token generation is the process of creating a token containing selected claims and signing it using the server's signing key.

The jsonwebtoken package provides the jwt.sign() method.
Syntax
jwt.sign(payload, secret, options);

Understanding the arguments
Argument	Responsibility
payload	Information to include in the token
secret	Private signing key
options	Signing algorithm, expiration and other configuration
Example
const token = jwt.sign(
    {
        id: "507f1f77bcf86cd799439011",
        email: "student5@example.com",
        sessionVersion: 0
    },
    secret,
    {
        algorithm: "HS256",
        expiresIn: "1h"
    }
);

Lesson 6.2 — What is token expiration?
Token expiration is the point in time after which an authentication token should no longer be accepted.

For example, if Lara logs in at 10:00 a.m. and receives a token with a one-hour lifetime, the token expires at 11:00 a.m.
Common expiration values
Value	Meaning
"""10s"""	10 seconds
"""1m"""	1 minute
"""15m"""	15 minutes
"""30m"""	30 minutes
"""1h"""	1 hour
"""12h"""	12 hours
"""1d"""	1 day
"""7d"""	7 days
For our application, we will use:
expiresIn: "1h"

Why should tokens expire?
Expiration limits the period during which a token can be used.

If someone obtains another user's token, a limited token lifetime reduces the time available for unauthorized access.
Lesson 6.3 — Understanding sessionVersion
Remember the following field in our existing user model.

File — src/models/userModel.ts
sessionVersion: {
    type: Number,
    default: 0
}

A session version is a number stored in a user's database record that allows the application to invalidate previously issued authentication tokens.

When Lara registers, her session version is initially 0.

When she logs in, her JWT contains:
{
    "id": "507f1f77bcf86cd799439011",
    "sessionVersion": 0
}

The authentication middleware will compare the session version in her token with the current session version in MongoDB.
Token version	Database version	Result
0	0	Accepted
0	1	Rejected
1	1	Accepted
1	2	Rejected
When will we change the session version?
In Practical Task 29, when a student successfully resets their password, we will increment their session version.

This will invalidate previously issued tokens without requiring us to change the JWT secret for every user.
Lesson 6.4 — What is token verification?
Token verification is the process of checking whether a supplied token satisfies the application's authentication requirements.

The jsonwebtoken package provides the jwt.verify() method.
Syntax
jwt.verify(token, secret, options);

Example
const payload = jwt.verify(
    token,
    secret,
    {
        algorithms: ["HS256"]
    }
);

When verification succeeds, the method returns the verified payload.

When verification fails, the synchronous method throws an error.


Token decoding and token verification
| `jwt.decode()` | `jwt.verify()` |
|----------------|----------------|
| Reads token information | Verifies signed token information |
| Does not require the signing secret | Requires an appropriate verification key |
| Does not verify the signature | Checks the signature |
| Does not enforce expiration | Checks expiration when present by default |
| Useful for inspecting demonstration tokens | Used for authentication |


General question
Create reusable JWT utility functions that allow the Student Management API to generate authentication tokens during login and verify authentication tokens when users request protected resources.
File to create
src/utils/tokenUtils.ts

| Function | Parameters | Return value        |
|----------|------------|---------------------|
| `generateToken` | `id`, `email`, `sessionVersion` | Signed JWT |
| `verifyToken` | `token` | Verified payload |


