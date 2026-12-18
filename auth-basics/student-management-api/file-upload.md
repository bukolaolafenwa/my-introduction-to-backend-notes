====================================================================
File Uploads, Image Processing, Cloud Storage and Email Integration
====================================================================
Lesson introduction
In our previous practical lessons, we successfully implemented:
- Student registration.
- Password hashing using bcrypt.
- User authentication using JWT.
- Administrator seeding.
- Role-based authorization.
- Student profile retrieval.
- Administrator retrieval of student records.
However, when a student retrieves their profile, the following properties are currently empty.
{
    "profilePicture": null,
    "portfolioImages": []
}

How can we allow students to upload their profile pictures?

How can students upload multiple images representing their projects or portfolios?

How can we reduce the size of uploaded images before storing them?

How can we automatically send students a welcome email after successful registration?

These are the problems we will solve in today's lesson.


Lesson objectives
By the end of this lesson, students should be able to:
1. Explain file uploading.
2. Explain multipart/form-data.
3. Receive files using Multer.
4. Validate uploaded files.
5. Resize and compress images using Sharp.
6. Upload images to Cloudinary.
7. Store image references in MongoDB.
8. Upload a single profile picture.
9. Upload multiple portfolio images.
10. Send transactional emails using Brevo.
11. Send automatic welcome emails after registration.
12. Test file uploads using Postman.


What is file uploading?
File uploading is the process of transferring a file from a client's device to a server for processing or storage.

Examples include:
- Uploading a profile picture.
- Uploading a product image.
- Uploading a CV.
- Uploading a portfolio.
- Uploading an assignment.
What is multipart/form-data?
multipart/form-data is an HTTP request body format that allows clients to send files and ordinary form fields within the same request.

Previously, we submitted registration information using JSON.
{
    "name": "Lara James",
    "email": "lara@example.com",
    "department": "Engineering",
    "level": 200
}

When uploading an image through Postman, we will use the form-data option.
Key	Type	Value
profilePicture	File	Select an image
What is Cloudinary?
Cloudinary is a cloud-based media management platform that allows applications to upload, store, manage and deliver images and videos.

After uploading an image, Cloudinary provides information including:
| Property.    | Purpose                                            |
|--------------|----------------------------------------------------|
| `secure_url` | HTTPS address used to access the uploaded image    |
| `public_id`  | Identifier used to manage or delete the uploaded image |
| `width`      | Image width |
| `height`     | Image height |
| `format`.    | Image format |
| `bytes`      | File size |
We will store the image URL and public ID in MongoDB.

-----------------

======================
Addition
npm install sharp
npm list multer cloudinary sharp @types/multer --depth=0

FILES TO ADD:
src/config/cloudinary.ts
src/config/email.ts
src/middleware/uploadMiddleware.ts
src/utils/processImage.ts
src/services/uploadService.ts
src/services/emailService.ts
src/routes/imageRoutes.ts
src/scripts/testBrevo.ts


=======
FURTHER STEPS FOR IMAGE UPLOAD
1. Installed sharp - responsible for image size reduction.
2. BREVO_WELCOME_ENABLED=true
3. Changed string in profile picture to IImage in the user interface.
 // profilePicture: string | null; 
     profilePicture: IImage | null;
4. In usermodel: 
 profilePicture: {
            // type: String,
            type: imageSchema,
            default: null
        },
        // add portfolio image
        portfolioImages: {
            type: [imageSchema],
            default: []
        },

5. Configure cloudinary


Question
New file — src/config/cloudinary.ts

Configure Cloudinary using the credentials stored in the application's environment variables.
Instructions
1. Open the config folder inside src.
2. Create cloudinary.ts.
3. Import "dotenv/config".
4. Import v2 from the Cloudinary package.
5. Rename v2 to cloudinary.
6. Call cloudinary.config().
7. Supply an object containing the configuration properties.
8. Create a property named cloud_name.
9. Retrieve its value from CLOUDINARY_CLOUD_NAME.
10. Create a property named api_key.
11. Retrieve its value from CLOUDINARY_API_KEY.
12. Create a property named api_secret.
13. Retrieve its value from CLOUDINARY_API_SECRET.
14. Enable secure HTTPS URLs.
15. Export the configured Cloudinary instance as the default export.

SOLUTION:
import 'dotenv/config';
import { v2 as cloudinary } from 'cloudinary';


cloudinary.config(
    {
        cloud_name: process.env.CLOUDINARY_CLOUD_NAME,
        api_key: process.env.CLOUDINARY_API_KEY,
        api_secret: process.env.CLOUDINARY_API_SECRET,

        secure: true
    }
);

export default cloudinary;


| Property     | Responsibility                                  |
|--------------|-------------------------------------------------|
| `cloud_name` | Identifies the Cloudinary product environment   |
| `api_key` | Identifies the credentials used by the application |
| `api_secret` | Authenticates signed server operations          |
| `secure`.  | Enables HTTPS delivery URLs                       |


-----
6. Receiving files using multer
What is Multer?
Multer is a Node.js middleware used to process HTTP requests containing multipart/form-data, particularly file uploads.

Multer allows us to access uploaded files using:
req.file

or:
req.files

Understanding Multer methods
| Method            | Responsibility             |
|-------------------|----------------------------|
| `single()`        | Receives one file |
| `array()`         | Receives multiple files under the same field |
| `fields()`        | Receives files under different field names |
| `memoryStorage()` | Temporarily stores uploaded file contents in memory |
| `diskStorage()`   | Stores uploaded files on disk |


We will use memoryStorage() because we want to process the images with Sharp and upload them directly to Cloudinary.
What is a Buffer?
A Buffer is a Node.js object used to represent binary data.

When an image is uploaded using Multer's memory storage, its binary contents become available through:
req.file.buffer

Sharp can then process the image buffer.


========================
Create the upload middleware
Question
New file — src/middleware/uploadMiddleware.ts

Create reusable Multer middleware that receives image files, temporarily stores them in memory, restricts file sizes and rejects unsupported file types.
Requirements
| Requirement | Value                     |
|-------------|---------------------------|
| Storage.    | Memory |
| Maximum individual file size | 5 MiB |
| Maximum files per request | 5 |
| Accepted image formats | JPEG, PNG and WebP |
| Additional text fields | 0 |
| Invalid image response | 400 |


Instructions
1. Open the middleware folder.
2. Create uploadMiddleware.ts.
3. Import multer.
4. Import the existing CustomError class.
5. Create an exported constant named upload.
6. Call multer().
7. Supply a configuration object.
8. Create a storage property.
9. Call multer.memoryStorage().
10. Create a limits object.
11. Restrict the maximum number of files to five.
12. Restrict each file to 5 MiB.
13. Restrict additional text fields to zero.
14. Create a function named fileFilter inside the configuration.
15. Give the function three parameters named req, file and done.
16. Create an array containing the accepted MIME types.
17. Retrieve the uploaded file's MIME type using file.mimetype.
18. Check whether the MIME type exists in the array.
19. Pass a CustomError to done if the type is unsupported.
20. Call done(null, true) if the file is accepted.

SOLUTION:
import multer from "multer";

import CustomError from "../utils/CustomError.js";


export const upload = multer({

    storage: multer.memoryStorage(),

    limits: {
        files: 5,
        fileSize: 5 * 1024 * 1024,
        fields: 0
    },

    fileFilter(req, file, done) {

        const types = [
            "image/jpeg",
            "image/png",
            "image/webp"
        ];

        if (!types.includes(file.mimetype)) {

            return done(
                new CustomError(
                    "Choose a JPEG, PNG or WebP image",
                    400
                )
            );
        }

        done(null, true); 
    }
});

- null indicates that no error occurred.
- true indicates that the file is accepted.


================
NEXT IS IMAGE PROCESSING USING SHARP:
What is Sharp?
Sharp is a Node.js image processing library used to manipulate images.

It supports operations such as:
- Resizing.
- Compression.
- Cropping.
- Rotation.
- Format conversion.
- Image metadata inspection.

Why do we process images?
Consider a student uploading a profile picture containing 4,000 by 3,000 pixels.

The application may only need an image suitable for displaying on a profile page.

Processing the image can reduce:
- Storage consumption.
- Bandwidth usage.
- Image loading time.
- Unnecessary upload costs.

What is WebP?
WebP is an image format that supports efficient compression while maintaining good visual quality.

We will convert accepted images to WebP before uploading them to Cloudinary.


----------
Create a reusable image processing function
Question
New file — src/utils/processImage.ts

Create an asynchronous function named processImage that receives an image buffer, validates its actual format, resizes the image and converts it to WebP.
Requirements:
| Property       | Value         |
|----------------|---------------|
| Function name | `processImage` |
| Parameter | `buffer` |
| Parameter type | `Buffer` |
| Maximum width | 1600 pixels |
| Maximum height | 1600 pixels |
| Maximum input pixels | 20 million |
| Output format | WebP |
| Quality | 85 |
| Enlarge smaller images | No |


Instructions
1. Open the utils folder.
2. Create processImage.ts.
3. Import sharp.
4. Import CustomError.
5. Create an exported asynchronous function named processImage.
6. Create a parameter named buffer.
7. Assign the parameter the type Buffer.
8. Create a try block.
9. Create an image processing instance using sharp().
10. Supply the received buffer.
11. Restrict the maximum input pixels to 20 million.
12. Retrieve the image metadata.
13. Confirm that the image is JPEG, PNG or WebP.
14. Reject unsupported image formats.
15. Correct the image orientation using rotate().
16. Resize the image to fit within 1600 by 1600 pixels.
17. Preserve the original aspect ratio.
18. Prevent enlargement of smaller images.
19. Convert the image to WebP.
20. Set the quality to 85.
21. Convert the processed image back to a buffer.
22. Await the operation.
23. Return the processed buffer.
24. Catch processing errors.
25. Throw a 400 application error for invalid images.

SOLUTION:
import sharp from "sharp";

import CustomError from "./CustomError.js";


export async function processImage(
    buffer: Buffer
) {

    try {

        const image = sharp(buffer, {
            limitInputPixels: 20_000_000
        });


        const info = await image.metadata();


        if (
            !info.format ||
            !["jpeg", "png", "webp"].includes(info.format)
        ) {
            throw new Error("Unsupported format");
        }


        return await image
            .rotate()
            .resize(1600, 1600, {
                fit: "inside",
                withoutEnlargement: true
            })
            .webp({
                quality: 85
            })
            .toBuffer();


    } catch {

        throw new CustomError(
            "Invalid image or too many pixels",
            400
        );
    }
}

| Method          | Responsibility                   |
|-----------------|----------------------------------|
| `sharp(buffer)` | Receives the original image |
| `metadata()` | Retrieves image information |
| `rotate()` | Corrects orientation using image metadata |
| `resize()` | Changes image dimensions |
| `webp()` | Converts the image to WebP |
| `toBuffer()` | Returns the processed binary data |



Our application can now receive and process an image.

We will upload the processed image to Cloudinary and store its reference in MongoDB.

====================
TIME TO TRY SINGLE FILE UPLOAD:
TO DO THAT, WE NEED TO Create the Cloudinary upload service
Question
New file — src/services/uploadService.ts

Create a reusable asynchronous function named uploadImage that processes an uploaded image using Sharp, uploads it to Cloudinary and returns its secure URL and public ID.
Instructions
1. Create uploadService.ts inside src/services.
2. Import the configured Cloudinary instance.
3. Import processImage.
4. Import the IImage interface.
5. Import CustomError.
6. Create an exported asynchronous function named uploadImage.
7. Give the function a parameter named buffer.
8. Assign it the type Buffer.
9. Create a second parameter named folder.
10. Assign it the type string.
11. Specify Promise<IImage> as the return type.
12. Pass the buffer to processImage.
13. Await the image processing operation.
14. Create and return a new Promise.
15. Call cloudinary.uploader.upload_stream().
16. Supply the destination folder.
17. Specify "image" as the resource type.
18. Handle unsuccessful uploads using reject.
19. Retrieve the successful upload's secure_url.
20. Retrieve its public_id.
21. Return the image reference using resolve.
22. Send the processed image buffer into the upload stream.

import cloudinary from "../config/cloudinary.js";

import { processImage } from "../utils/processImage.js";

import type { IImage } from "../types/userTypes.js";

import CustomError from "../utils/CustomError.js";


export async function uploadImage(
    buffer: Buffer,
    folder: string
): Promise<IImage> {

    const data = await processImage(buffer);


    return new Promise((resolve, reject) => {

        const stream =
            cloudinary.uploader.upload_stream(

                {
                    folder,
                    resource_type: "image"
                },

                (error, result) => {

                    if (
                        error ||
                        !result?.secure_url ||
                        !result.public_id
                    ) {

                        reject(
                            new CustomError(
                                "Cloudinary upload failed",
                                502
                            )
                        );

                        return;
                    }


                    resolve({
                        url: result.secure_url,
                        publicId: result.public_id
                    });

                }
            );


        stream.on("error", () => {

            reject(
                new CustomError(
                    "Cloudinary upload failed",
                    502
                )
            );
        });


        stream.end(data);

    });
}

What is a Promise?
A Promise is a JavaScript object representing the eventual success or failure of an asynchronous operation.
| Keyword     | Responsibility                       |
|-------------|--------------------------------------|
| `resolve()` | Completes the operation successfully |
| `reject()`  | Reports an unsuccessful operation |
| `await`     | Waits for the Promise to settle |

What is an upload stream?
An upload stream allows us to send binary data to Cloudinary directly.

This means we can upload the processed image without first saving it as a permanent file on our computer.

-----------
Create the image removal function
Question
File — src/services/uploadService.ts

Create an asynchronous function named removeImage that removes a previously uploaded image from Cloudinary using its public ID.
Instructions
1. Open uploadService.ts.
2. Keep the uploadImage function.
3. Underneath it, create another asynchronous function named removeImage.
4. Export the function.
5. Create a parameter named image.
6. Assign the parameter the IImage type.
7. Create a try block.
8. Call cloudinary.uploader.destroy().
9. Supply image.publicId.
10. Await the operation.
11. Catch unsuccessful deletion attempts.
12. Log the image identifier for subsequent cleanup.

SOLUTION:
export async function removeImage(image: IImage) {

    try {

        await cloudinary.uploader.destroy(
            image.publicId
        );

    } catch {

        console.error(
            "Review Cloudinary cleanup for",
            image.publicId
        );
    }
}

Why do we need this function?
When a student replaces an existing profile picture, we should remove the previous image from Cloudinary after successfully saving the replacement.

Otherwise, unused images will continue consuming cloud storage.


------------
Create the profile picture upload endpoint
Question
New file — src/routes/imageRoutes.ts

Create a protected endpoint that allows an authenticated student to upload or replace their profile picture.
Endpoint
PATCH http://localhost:3000/api/students/profile-picture

Requirements
| Requirement        | Value                  |
|--------------------|------------------------|
| HTTP method        | PATCH |
| Authentication     | Required |
| Permitted role     | Student |
| Form-data key      | `profilePicture` |
| Maximum files      | 1 |
| Maximum file size  | 5 MiB |
| Destination folder | `students/profiles` |


Instructions
1. Create imageRoutes.ts inside src/routes.
2. Import Router from Express.
3. Import the existing authenticate middleware.
4. Import authorizeRoles.
5. Import the configured Multer middleware.
6. Import uploadImage.
7. Import removeImage.
8. Import the existing User model.
9. Import CustomError.
10. Create an Express router.
11. Create a PATCH route named /profile-picture.
12. Authenticate the incoming request.
13. Restrict the operation to students.
14. Call upload.single().
15. Supply "profilePicture" as the field name.
16. Retrieve the uploaded file using req.file.
17. Check whether a file was supplied.
18. Retrieve the authenticated student's ID from req.user.
19. Upload the file buffer to Cloudinary.
20. Save the returned image reference in profilePicture.
21. Remove the previous profile picture after a successful replacement.
22. Return an HTTP status code of 200.
23. Return the newly uploaded image information.
24. Forward errors to the centralized error handler.

SOLUTION:
import { Router } from "express";

import { authenticate } from "../middleware/authMiddleware.js";

import { authorizeRoles } from "../middleware/roleMiddleware.js";

import { upload } from "../middleware/uploadMiddleware.js";

import { uploadImage } from "../services/uploadService.js";

import User from "../models/userModel.js";

import CustomError from "../utils/CustomError.js";


const router = Router();


// Upload a single profile picture
router.patch(
    "/profile-picture",

    authenticate,

    authorizeRoles("student"),

    upload.single("profilePicture"),

    async (req, res, next) => {

        try {

            // Check if the student is authenticated
            if (!req.user) {
                throw new CustomError("Login required", 401);
            }


            // Check if an image was uploaded
            if (!req.file) {
                throw new CustomError("Please select an image", 400);
            }


            // Upload the image to Cloudinary
            const image = await uploadImage(
                req.file.buffer,
                "students/profiles"
            );


            // Update the student's profile picture
            const student = await User.findByIdAndUpdate(
                req.user.id,

                {
                    profilePicture: image
                },

                {
                    new: true,
                    runValidators: true
                }
            ).select("name email profilePicture");


            // Check if the student exists
            if (!student) {
                throw new CustomError("Student not found", 404);
            }


            // Return successful response
            res.status(200).json({
                message: "Profile picture uploaded successfully",
                student
            });

        } catch (error) {

            next(error);
        }
    }
);


export default router;


=====================
MULTIPLE FILE UPLOAD
What is a multiple file upload?
A multiple file upload allows a client to submit more than one file within a single HTTP request.

For example, a student may want to upload images representing five different projects.
Single vs multiple image uploads

| Single upload     | Multiple upload  |
|-------------------|------------------|
| `upload.single()` | `upload.array()` |
| `req.file`        | `req.files` |
| One image         | Multiple images |
| `profilePicture`  | `portfolioImages` |
| Replaces an image | Appends images |


Create the multiple image upload endpoint
Question
File — src/routes/imageRoutes.ts

Create a protected endpoint that allows authenticated students to upload a maximum of five portfolio images per request.
Endpoint
POST http://localhost:3000/api/students/portfolio-images

Instructions
1. Open src/routes/imageRoutes.ts.
2. Retain the existing profile picture route.
3. Create a POST route named /portfolio-images.
4. Apply the authentication middleware.
5. Restrict the endpoint to students.
6. Call upload.array().
7. Supply "portfolioImages" as the first argument.
8. Supply 5 as the second argument.
9. Retrieve the files using req.files.
10. Confirm that at least one file was submitted.
11. Create an empty array for uploaded image references.
12. Loop through the received files.
13. Retrieve each file's buffer.
14. Process and upload each image.
15. Store each returned image reference in the array.
16. Retrieve the authenticated student's ID.
17. Append the image references to portfolioImages.
18. Preserve existing portfolio images.
19. Return an HTTP status code of 200.
20. Return the newly uploaded image references.

SOLUTION:
router.post(
    "/portfolio-images",

    authenticate,

    authorizeRoles("student"),

    receive(
        upload.array("portfolioImages", 5)
    ),

    saveImages(false)
);



Create the reusable image-handling logic
Question
File — src/routes/imageRoutes.ts

Create reusable functions named receive and saveImages that handle Multer errors and process both single and multiple image uploads.
Instructions
1. Create a function named receive.
2. Allow it to receive a Multer request handler.
3. Execute the supplied handler.
4. Convert oversized file errors into HTTP 413 errors.
5. Convert invalid form-data errors into HTTP 400 errors.
6. Create a second function named saveImages.
7. Give it a Boolean parameter named single.
8. Return an asynchronous Express request handler.
9. Retrieve either req.file or req.files.
10. Convert the received files into an array.
11. Check whether images were received.
12. Confirm that Cloudinary credentials are configured.
13. Upload each image using uploadImage.
14. Collect the resulting references.
15. Use $set when updating a profile picture.
16. Use $push and $each when adding portfolio images.
17. Restrict the database update to the authenticated student.
18. Remove the previous profile picture after successfully updating MongoDB.
19. Attempt to remove newly uploaded images when an upload fails before database persistence.
20. Return the appropriate success response.
21. Export the router.
What is $set?
$set is a MongoDB update operator that assigns a new value to a specified property.
{
    $set: {
        profilePicture: uploadedImage
    }
}

What is $push?
$push is a MongoDB update operator that adds an item to an existing array.
What is $each?
$each allows multiple values to be added individually to an array using a single update operation.
{
    $push: {
        portfolioImages: {
            $each: uploadedImages
        }
    }
}


FULL IMAGE ROUTES SOLUTION:
import {
    Router,
    type RequestHandler
} from "express";

import multer from "multer";

import { authenticate }
    from "../middleware/authMiddleware.js";

import { authorizeRoles }
    from "../middleware/roleMiddleware.js";

import { upload }
    from "../middleware/uploadMiddleware.js";

import {
    uploadImage,
    removeImage
} from "../services/uploadService.js";

import User from "../models/userModel.js";

import type { IImage }
    from "../types/userTypes.js";

import CustomError
    from "../utils/CustomError.js";


const router = Router();


// Handle Multer errors
function receive(
    parser: RequestHandler
): RequestHandler {

    return (req, res, next) => {

        parser(req, res, (error?: unknown) => {

            if (!error || error instanceof CustomError) {
                return next(error);
            }

            const large =
                error instanceof multer.MulterError &&
                error.code === "LIMIT_FILE_SIZE";

            next(
                new CustomError(
                    large
                        ? "Maximum 5 MiB per image"
                        : "Check the file field and number of images",

                    large ? 413 : 400
                )
            );
        });
    };
}


// Process and save uploaded images
function saveImages(
    single: boolean
): RequestHandler {

    return async (req, res, next) => {

        const added: IImage[] = [];

        let writing = false;

        try {

            if (!req.user) {
                throw new CustomError(
                    "Login required",
                    401
                );
            }


            const files = single
                ? (req.file ? [req.file] : [])
                : (Array.isArray(req.files)
                    ? req.files
                    : []);


            if (!files.length) {
                throw new CustomError(
                    "Choose an image",
                    400
                );
            }


            if (
                !process.env.CLOUDINARY_CLOUD_NAME ||
                !process.env.CLOUDINARY_API_KEY ||
                !process.env.CLOUDINARY_API_SECRET
            ) {
                throw new CustomError(
                    "Configure Cloudinary",
                    503
                );
            }


            const owner = {
                _id: req.user.id,
                role: "student" as const
            };


            const folder = single
                ? "students/profiles"
                : "students/portfolios";


            // Upload each image
            for (const file of files) {

                const image = await uploadImage(
                    file.buffer,
                    folder
                );

                added.push(image);
            }


            // Update MongoDB
            writing = true;

            const previous =
                await User.findOneAndUpdate(

                    owner,

                    single
                        ? {
                            $set: {
                                profilePicture: added[0]
                            }
                        }
                        : {
                            $push: {
                                portfolioImages: {
                                    $each: added
                                }
                            }
                        },

                    {
                        new: false,
                        runValidators: true
                    }

                ).select("profilePicture");


            if (!previous) {

                writing = false;

                throw new CustomError(
                    "Student not found",
                    404
                );
            }


            // Remove old profile picture
            if (
                single &&
                previous.profilePicture?.publicId
            ) {

                await removeImage(
                    previous.profilePicture
                );
            }


            res.status(200).json(

                single
                    ? {
                        message: "Profile picture updated",
                        profilePicture: added[0]
                    }
                    : {
                        message: "Portfolio images added",
                        added
                    }
            );


        } catch (error) {

            if (!writing) {

                await Promise.all(
                    added.map(removeImage)
                );

            } else {

                console.warn(
                    "Check database and Cloudinary references:",
                    added.map(image => image.publicId)
                );
            }

            next(error);
        }
    };
}


// Single profile picture
router.patch(
    "/profile-picture",

    authenticate,

    authorizeRoles("student"),

    receive(
        upload.single("profilePicture")
    ),

    saveImages(true)
);


// Multiple portfolio images
router.post(
    "/portfolio-images",

    authenticate,

    authorizeRoles("student"),

    receive(
        upload.array("portfolioImages", 5)
    ),

    saveImages(false)
);


export default router;


=========================
## 1. Single image upload — Profile picture

**Method:** `PATCH`

**Endpoint:**

```http
http://localhost:3000/api/students/profile-picture
```

**Authorization:** Bearer Token (Student JWT)

**Body → form-data**

| Key | Type | Value |
|---|---|---|
| `profilePicture` | File | Select an image |

**Expected status:** `200 OK`

---

## 2. Multiple image uploads — Portfolio images

**Method:** `POST`

**Endpoint:**

```http
http://localhost:3000/api/students/portfolio-images
```

**Authorization:** Bearer Token (Student JWT)

**Body → form-data**

| Key | Type | Value |
|---|---|---|
| `portfolioImages` | File | image1.jpg |
| `portfolioImages` | File | image2.png |
| `portfolioImages` | File | image3.jpg |

Use the same key for each image. Maximum of five images per request.

**Expected status:** `200 OK`

---

## 3. Retrieve the uploaded images

**Method:** `GET`

```http
http://localhost:3000/api/students/profile
```

**Authorization:** Bearer Token (Student JWT)

**Body:** None

---

## Quick reference

| Feature | Method | Form-data key |
|---|---|---|
| Single image upload | PATCH | `profilePicture` |
| Multiple image uploads | POST | `portfolioImages` |
| Retrieve profile | GET | None |

**Important:**

- Change the form-data field type from **Text** to **File**.
- Accepted formats are JPEG, PNG and WebP.
- Maximum file size is 5 MiB per image.
- Allow Postman to generate the Content-Type header automatically.
- Ensure you have implemented the multiple upload route before testing the second endpoint.

