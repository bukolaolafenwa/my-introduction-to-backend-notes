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