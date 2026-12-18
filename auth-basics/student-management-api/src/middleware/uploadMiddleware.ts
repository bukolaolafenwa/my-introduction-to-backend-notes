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