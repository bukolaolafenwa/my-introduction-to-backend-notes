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