# Introduction to Databases and CRUD Operations with MongoDB, Mongoose and TypeScript

## Learning objectives

By the end of this lesson, students should be able to:

- Explain what a database is and why it is important in backend development.
- Differentiate between relational and non-relational databases.
- Understand MongoDB, Mongoose, MongoDB Atlas and MongoDB Compass.
- Connect a Node.js application to MongoDB.
- Understand asynchronous database operations.
- Create schemas and models using Mongoose.
- Understand MongoDB document IDs.
- Perform Create, Read, Update and Delete operations.
- Apply basic schema validation.
- Sort, filter, limit and count database records.
- Understand environment variables.
- Connect database operations to Express request methods, controllers and HTTP status codes.

---

# 1. Introduction to databases

## What is a database?

A database is an organised collection of data that an application can store, retrieve, update and manage electronically.

For example:
---------------------------------------------------
| Application | Information stored in its database |
|------------------------------|-----------------|
| Online store                 | Products, customers and orders          |
| School portal                | Students, courses and results           |
| Banking application          | Accounts and transactions               |
| Library application          | Books and borrowing records             |
| Property listing application | Properties, users and property owners   |

Throughout this lesson, we will build a small classroom library application.

## Why do we need a database?

Consider this array:
const books = [
  { title: "Purple Hibiscus", available: true }
];

books.push({
  title: "Things Fall Apart",
  available: true
});

console.log(books);


The new book is added to the array in the application's memory. When the application stops and restarts, the newly added book is lost.

A database allows us to store information persistently so that it remains available after the application has been restarted.
---------------------------------------------------
| JavaScript array   | Database              |
|----------------------------|----------------|
| Stores information in application memory. | Stores information persistently.                              |
| Suitable for simple practice exercises. | Suitable for managing application records.                      |
| Runtime changes are lost when the application restarts. | Saved changes remain available after a restart. |
| Uses JavaScript methods to manage records. | Provides database operations for managing records.           |

JSON files can also store information persistently. Databases provide additional capabilities for searching, updating, organising and managing records as applications grow.

### Classroom question

If a student borrows a library book and the backend application restarts, should the book still appear as borrowed?

Answer: Yes. The updated availability should have been saved in the database.

---

## 2. How the frontend, backend and database work together

Imagine a student clicks Borrow on a library website.

### The request goes from the frontend to the database

1. Frontend — The student clicks Borrow. The frontend sends a request to the backend with the ID of the selected book.
2. Backend — The backend receives the request and asks the database to mark the book as borrowed if it is still available.
3. Database — If the book is available, the database saves the change and reports the result to the backend.


### The result goes back to the frontend
4. Backend — The backend uses the database result to send a response to the frontend. For example, it confirms that the book was borrowed or reports that the book is already on loan.
5. Frontend — The frontend displays the result to the student. For example, it shows “Book borrowed successfully” and updates the book’s availability on the page.

For our first exercises, we’ll use TypeScript scripts to communicate with MongoDB. Later, we’ll move those database operations into an Express API and use Postman to send requests and inspect the responses.

| Layer         | Responsibility       |
|---------------|----------------------|
| Frontend      | Displays information and collects user input.|
| Backend       | Receives requests, processes information and communicates with the database. |
| Database      | Stores and manages application data. |

For our early exercises, we will communicate with MongoDB directly through TypeScript scripts. Later, we will connect these operations to Express routes and controllers and test them using Postman.

-----------------------

# 3. Types of databases

## A. Relational databases

A relational database organises information into tables consisting of rows and columns.

For example, a books table:

| ID | Title | Author | Available |
|----|-------|--------|-----------|
| 1 | Purple Hibiscus | Chimamanda Ngozi Adichie | true |
| 2 | Things Fall Apart | Chinua Achebe | false |

Relational databases commonly use SQL, which stands for Structured Query Language.

Examples include:

- MySQL
- PostgreSQL
- SQLite
- Microsoft SQL Server

## B. Non-relational databases

Non-relational databases, commonly grouped under NoSQL databases, use different approaches to storing information.

MongoDB is a document-based NoSQL database.

A document in MongoDB looks similar to a JavaScript object.
{
  "title": "Purple Hibiscus",
  "author": "Chimamanda Ngozi Adichie",
  "available": true
}


MongoDB stores documents using *BSON*, which stands for Binary JSON.

### Relational and non-relational databases

| Relational database | MongoDB document database |
|-------------|------------------------------|
| Table       | Collection                   |
| Row         | Document                     |
| Column      | Field                        |
| Primary key | `_id`                        |
| Examples include MySQL and PostgreSQL | MongoDB |

---

# 4. Introduction to MongoDB

## What is MongoDB?

MongoDB is a document-oriented database management system that stores and manages data in documents.

## Important MongoDB terminology

| Term.     |  Meaning | Library example |
|-----------|----------|-----------------|
| Database | An organised container for collections. | `classroom_library` |
| Collection | A group of related documents. | `books` |
| Document | An individual data record. | A record for Purple Hibiscus |
| Field | A named piece of information. | `title`, `author`, `available` |
| Value | Information assigned to a field. | `"Purple Hibiscus"` |
| `_id` | A unique identifier for a document. | A generated book ID |



### Practice task 1

Imagine you are building a school management application.

Identify:

1. A suitable database name.
2. Two collections.
3. Three fields for each collection.

Sample solution
---------------------------------------------------
| Database          | Collection | Fields        |
|-------------------|------------|---------------|
| `school_database` | `students` | `name`, `email`, `course`.   |
| `school_database` | `courses`  | `title`, `duration`, `price` |
------------------------------------------------


# 5. MongoDB installation and account setup

There are two common ways to use MongoDB during development.

## Option A. MongoDB Atlas

MongoDB Atlas is a cloud-hosted MongoDB service that allows developers to access their databases over the internet.

It provides a free cluster option suitable for learning.

### Setting up MongoDB Atlas

1. Visit [MongoDB Atlas] https://www.mongodb.com/atlas.
2. Create an account and complete account verification.
3. Create or select a project.
4. Create a database cluster.
5. Select the free *M0* option.
6. Choose an available cloud provider and region.
7. Create a database user with a username and password.
8. Add your current IP address to the project's IP access list.
9. Select *Connect* on your cluster.
10. Choose the application driver connection method and select Node.js.
11. Copy the connection string provided by Atlas.

The database username and password are credentials your application uses to connect to MongoDB.

An Atlas connection string looks similar to this:

mongodb+srv://<username>:<password>@cluster.example.mongodb.net/classroom_library


Use the hostname and connection options provided by your own Atlas cluster. Replace the credential placeholders with your database user's details. Special characters in passwords may require URL encoding.

Official guide — [Deploy a free MongoDB Atlas cluster] https://www.mongodb.com/docs/atlas/tutorial/deploy-free-tier-cluster/.



| Component           | Meaning                                    |
|---------------------|--------------------------------------------|
| `mongodb://`.       | MongoDB connection protocol.               |
| `127.0.0.1`         | The local computer.                        |
| `27017`             | MongoDB's default server port.             |
| `classroom_library` | The database name used by our application. |

Official guide — [Install MongoDB Community Edition] https://www.mongodb.com/docs/manual/administration/install-community/.



=====================
## Introduction to MongoDB Compass

MongoDB Compass is a graphical application that allows developers to view and manage MongoDB databases visually.

Download it from [MongoDB Compass] https://www.mongodb.com/try/download/compass

With Compass, students can:

- View databases.
- View collections.
- Inspect documents.
- View document IDs.
- Search and filter records.
- Verify database changes.

Open Compass, enter your local or Atlas connection string and click Connect.


### Understanding the different tools

| Tool            | Responsibility                                           |
|-----------------|----------------------------------------------------------|
| MongoDB         | Stores and manages application data.                     |
| MongoDB Atlas   | Hosts MongoDB databases in the cloud.                    |
| MongoDB Compass | Provides a graphical interface for inspecting databases. |
| Mongoose        | Connects our Node.js application to MongoDB.             |
| Postman         | Sends HTTP requests to our Express API.                  |



==================
Introduction to Mongoose

## What is Mongoose?

Mongoose is a third-party Node.js library that simplifies working with MongoDB databases.

It is commonly described as an Object Data Modelling (ODM) library.

Mongoose helps developers:

- Connect to MongoDB.
- Define the structure of documents.
- Validate data.
- Create records.
- Retrieve records.
- Update records.
- Delete records.

## MongoDB, Mongoose, schemas and models

| Term     | Meaning                        |
|----------|--------------------------------|
| MongoDB  | The database system that stores the information. |
| Mongoose | The library used by our Node.js application to communicate with MongoDB. |
| Schema   | Defines the expected fields, data types and rules of documents. |
| Model    | Provides methods for performing database operations. |



2. What is a schema?
A Mongoose schema describes the fields Mongoose expects a document to have. It can also contain rules for those fields.
For our library, we want each book to have:
| Field | What it stores | Mongoose type | Required?|
|-------|----------------|---------------|----------|
| `title` | The book’s title | `String`  | Yes      |
| `author` | The author’s name | `String` | Yes     |
| `year` | The publication year | `Number` | Yes    |


import { Schema } from "mongoose";

const bookSchema = new Schema(
    {
  title: { type: String, 
            required: true },
  author: { type: String, 
            required: true },
  year: { type: Number, 
            required: true }
}
);



Let’s examine one field:
title: { type: String, required: true }
- title is the field name.
- type: String tells Mongoose that the field stores text.
- required: true means the field must have a value when Mongoose validates the document.

Remember: A Mongoose schema provides rules for data handled through Mongoose. It does not automatically apply those rules to every other application that writes directly to MongoDB.


==========
MODEL
What is a model?
A model is created from a schema. Your application uses the model to work with documents in MongoDB.
const Book = model("Book", bookSchema);
In this line:
- model is a Mongoose function.
- "Book" is the model name.
- bookSchema contains the fields and rules.
The Book model provides methods such as:
Book.create();   // Create a book
Book.find();     // Find books
Book.findById(); // Find one book by its ID
Mongoose normally uses the model name Book to work with a collection called books. 


Mongoose model documentation Schema and model: the difference.

| Schema                    | Model               |
|---------------------------|---------------------|
| Defines fields and rules. | Provides a way to work with documents. |
| Example: a book requires a `title`. | Example: use `Book.find()` to retrieve books. |
| Created using `new Schema()`. | Created using `model()`. |


=====================================
Understanding asynchronous database operations

Database operations require communication between our backend application and the database. These operations may take time to complete.

We use asynchronous programming to handle them.

## A. `async`

The `async` keyword declares an asynchronous function.

async function getBooks() {
  // Database operations will go here.
}


## B. `await`

The `await` keyword waits for an asynchronous operation to settle before continuing execution inside the function.
const books = await Book.find();

console.log(books);


## C. `try...catch`

We use `try...catch` to handle errors that might occur during database operations.
try {
  const books = await Book.find();

  console.log(books);
} catch (error) {
  console.log("Unable to retrieve books.");
}


## D. `finally`

The `finally` block executes after the `try` and `catch` blocks, whether the operation succeeds or fails.
finally {
  await mongoose.disconnect();
}
This is particularly useful in our standalone database practice scripts.

### Quick reference
-------------------------------------------------
| Keyword   | Purpose                           |
|-----------|-----------------------------------|
| `async`   | Declares an asynchronous function.              |
| `await`   | Waits for a promise to settle.                  |
| `try`     | Contains the operation we want to perform.      |
| `catch`   | Handles errors.                                 |
| `finally` | Performs an operation after success or failure. |

---


# 9. Understanding environment variables

An environment variable is a named configuration value that an application can access while it is running.

Environment variables commonly store:

- Database connection strings.
- Port numbers.
- API keys.
- Database credentials.
- Application configuration.

## Step 1. Create a `.env` file


=================================

Setting up the practical project
Yes, that setup works well for a **TypeScript backend using Express, Mongoose, and MongoDB**. Express handles HTTP requests, Mongoose connects to MongoDB and manages data models, and TypeScript checks your code.
===========================
Here’s a cleaned-up version of your setup:

mkdir classroom-library
cd classroom-library

npm init -y

npm install express mongoose dotenv
npm install -D typescript tsx @types/node @types/express

npm pkg set type=module
npm pkg set "scripts.dev=tsx watch src/server.ts" "scripts.build=tsc" "scripts.start=node dist/server.js"

mkdir src

================================
| Package          | Purpose                                              |
|------------------|------------------------------------------------------|
| `express`        | Creates the backend server and handles requests.     |
| `mongoose`       | Connects to MongoDB and provides schemas and models. |
| `dotenv`         | Loads settings from a `.env` file.                   |
| `typescript`     | Checks and compiles TypeScript.                      |
| `tsx`            | Runs TypeScript directly during development.         |
| `@types/node`    | Provides TypeScript definitions for Node.js.         |
| `@types/express` | Provides TypeScript definitions for Express.         |

Mongoose includes its own TypeScript definitions, so you don’t need `@types/mongoose`.

### 1. Create `tsconfig.json`

In the project root, create `tsconfig.json`:

{
  "compilerOptions": {
    "target": "ES2022",
    "module": "NodeNext",
    "rootDir": "src",
    "outDir": "dist",
    "types": ["node"],
    "strict": true,
    "noEmitOnError": true
  },
  "include": ["src/**/*.ts"]
}


### 2. Create `.env`

For a local MongoDB server, create a `.env` file in the project root:
PORT=3000
MONGODB_URI=mongodb://127.0.0.1:27017/classroom_library


Alternatively, replace `MONGODB_URI` with your MongoDB Atlas connection string.

Create a `.gitignore` file to keep dependencies, compiled files, and secrets out of Git:
gitignore
node_modules/
dist/
.env


3. Create a database configuration file
TO BE CONTINUED FROM HERE...


# Practice task: Define a Book schema and create a model

A school wants to store information about its library books in MongoDB.

Your task is to create a **Mongoose schema** that describes a book and a **model** that the application can use to work with book records.

## Before you begin

Use your existing `classroom-library` project. Make sure Mongoose is installed:
npm install mongoose


Your project should already have a `src` folder.

## What a book should contain

Each book must have these fields:

| Field | Mongoose type | Required? | Example |
|---|---|---|---|
| `title` | `String` | Yes | `"Things Fall Apart"` |
| `author` | `String` | Yes | `"Chinua Achebe"` |
| `year` | `Number` | Yes | `1958` |

---

## Step 1: Create the model file

1. Open your project in your code editor.
2. Inside the `src` folder, create a folder named `models`.
3. Inside `models`, create a file named `Book.ts`.

Your project should now include:
classroom-library/
└── src/
    ├── models/
    │   └── Book.ts
    └── server.ts

Keep any other files you already have, such as `config/database.ts`.

---

## Step 2: Import from Mongoose

At the top of `Book.ts`:

1. Import `Schema` from `"mongoose"`.
2. Import `model` from `"mongoose"`.

You will use `Schema` to describe the book and `model` to create the model.

---

## Step 3: Define the schema

Below the import:

1. Create a constant named `bookSchema`.
2. Use `new Schema()` to create the schema.
3. Inside the schema, add the `title` field:
   - Set its type to `String`.
   - Make it required.
4. Add the `author` field:
   - Set its type to `String`.
   - Make it required.
5. Add the `year` field:
   - Set its type to `Number`.
   - Make it required.

Hint: A required text field follows this pattern:
fieldName: {
  type: String,
  required: true
}


---

## Step 4: Create and export the model

Below the schema:

1. Call the Mongoose `model()` function.
2. Pass `"Book"` as the model name.
3. Pass `bookSchema` as the schema.
4. Store the result in a constant named `Book`.
5. Export `Book` as the default export.

---

## Step 5: Check your work

From the project root, run:
npm run build


Check that the project compiles without TypeScript errors.

Then review your `Book.ts` file. It should contain:

- An import for `Schema` and `model`.
- A `bookSchema` with three required fields.
- A `Book` model created from the schema.
- A default export of the model.

> Creating a model does not save a book to MongoDB. It prepares your application to create and retrieve book documents later.

---

## Step 6: Test the required fields

You can test the schema without saving data or connecting to MongoDB.

1. Create a file named `src/checkBook.ts`.
2. Import `Book` from `./models/Book.js`.
3. Create a book document with all three fields:

   const validBook = new Book({
     title: "Things Fall Apart",
     author: "Chinua Achebe",
     year: 1958
   });

4. Call `validBook.validateSync()` and print the result.
5. Create a second book document with an `author` and `year`, but **without a title**.
6. Call `validateSync()` on the second book and print the result.
7. Run the file:
   npx tsx src/checkBook.ts

Expected result:

- The valid book produces `undefined`, meaning no validation error was found.
- The book without a title produces a validation error mentioning `title`.
- Neither book is saved to MongoDB by this test.

## Check your understanding

1. What does `bookSchema` describe?
2. What does `required: true` mean?
3. What is the purpose of the `Book` model?
4. Why do you export the model?
5. What is the difference between creating a model and saving a book?

SOLUTION

