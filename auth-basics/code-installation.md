# TUESDAY TO THURSDAY — BACKEND INSTALLATIONS

INITIAL STRUCTURE:
student-management-api/
│
├── node_modules/
├── src/
│   ├── practice.ts
│   └── server.ts
│
├── .env
├── .env.example
├── .gitignore
├── package.json
├── package-lock.json
└── tsconfig.json


## 1. Required software

- [Node.js (22 or later)](https://nodejs.org/)
- [Visual Studio Code](https://code.visualstudio.com/)
- [Postman](https://www.postman.com/downloads/)
- [MongoDB Compass](https://www.mongodb.com/try/download/compass)
- [Git](https://git-scm.com/downloads)

------------
## 2. Required accounts

- [GitHub](https://github.com/)
- [MongoDB Atlas](https://www.mongodb.com/atlas)
- [Brevo](https://www.brevo.com/)
- [Cloudinary](https://cloudinary.com/)


-------------
## 3. Project setup and installations

Copy and run the following commands in your VS Code terminal.
node -v

npm -v

git --version

mkdir student-management-api

cd student-management-api

npm init -y

npm install express@5 mongoose dotenv bcryptjs jsonwebtoken multer cloudinary cors

npm install -D typescript tsx @types/node @types/express@5 @types/jsonwebtoken @types/multer @types/cors

npx tsc --init

npm pkg set scripts.dev="tsx watch src/server.ts" scripts.build="tsc" scripts.start="node dist/server.js" scripts.typecheck="tsc --noEmit"

npm pkg delete scripts.test

npm pkg get scripts

npm list --depth=0


----------------

## 4. Configure `tsconfig.json`

Replace the entire content with the following.

{
  "compilerOptions": {
    "target": "ES2022",
    "module": "NodeNext",
    "moduleResolution": "NodeNext",
    "rootDir": "./src",
    "outDir": "./dist",
    "strict": true,
    "esModuleInterop": true,
    "skipLibCheck": true,
    "types": ["node"]
  },
  "include": ["src/**/*"],
  "exclude": ["node_modules", "dist"]
}

----------------------
## 6. Configure `.gitignore`
node_modules/
.env
.env.*
!.env.example
dist/
uploads/
*.log
.DS_Store


----------------------
## 7. Configure `.env`
PORT=5000

FRONTEND_URL=http://localhost:5173

MONGODB_URI=

JWT_SECRET=

ADMIN_EMAIL=

ADMIN_PASSWORD=

BREVO_API_KEY=

BREVO_SENDER_EMAIL=

BREVO_SENDER_NAME=Student Management API

TEST_EMAIL=

CLOUDINARY_CLOUD_NAME=

CLOUDINARY_API_KEY=

CLOUDINARY_API_SECRET=


## 8. Generate JWT secret
node -e "console.log(require('crypto').randomBytes(32).toString('hex'))"

Copy the generated value into `JWT_SECRET` in your `.env` file.

## 9. Verify TypeScript configuration
npm run typecheck


## 10. Commands to use during the lessons
Start development server
npm run dev


Run practice file
npx tsx src/practice.ts

Check TypeScript errors
npm run typecheck

Build application
npm run build

Start compiled application
npm start

JWT EXPIRE RANGE...
| Value | Duration   |
|-------|------------|
| `30s` | 30 seconds |
| `5m`  | 5 minutes  |
| `15m` | 15 minutes |
| `30m` | 30 minutes |
| `1h`  | 1 hour     |
| `12h` | 12 hours   |
| `1d`  | 1 day      |
| `7d`  | 7 days     |
| `30d` | 30 days    |
| `365d`| 1 year     |

FINAL STRUCTURE FOR THIS LESSON:
student-management-api/
│
├── node_modules/
│
├── src/
│   │
│   ├── config/
│   │   └── database.ts
│   │
│   ├── models/
│   │   └── userModel.ts
│   │
│   ├── controllers/
│   │   ├── homeController.ts
│   │   └── authController.ts
│   │
│   ├── routes/
│   │   ├── homeRoutes.ts
│   │   └── authRoutes.ts
│   │
│   ├── services/
│   │   └── authService.ts
│   │
│   ├── utils/
│   │   ├── passwordUtils.ts
│   │   ├── tokenUtils.ts
│   │   └── AppError.ts
│   │
│   ├── middleware/
│   │   └── errorMiddleware.ts
│   │
│   ├── practice.ts
│   └── server.ts
│
├── .env
├── .env.example
├── .gitignore
├── package.json
├── package-lock.json
└── tsconfig.json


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


