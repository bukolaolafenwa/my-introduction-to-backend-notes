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




// Instructions
// 1. Open the config folder inside src.
// 2. Create cloudinary.ts.
// 3. Import "dotenv/config".
// 4. Import v2 from the Cloudinary package.
// 5. Rename v2 to cloudinary.
// 6. Call cloudinary.config().
// 7. Supply an object containing the configuration properties. They will be inside the config parenthesses...
// 8. Create a property named cloud_name.
// 9. Retrieve its value from CLOUDINARY_CLOUD_NAME.
// 10. Create a property named api_key.
// 11. Retrieve its value from CLOUDINARY_API_KEY.
// 12. Create a property named api_secret.
// 13. Retrieve its value from CLOUDINARY_API_SECRET.
// 14. Enable secure HTTPS URLs.
// 15. Export the configured Cloudinary instance as the default export.