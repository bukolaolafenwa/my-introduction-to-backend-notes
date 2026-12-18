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