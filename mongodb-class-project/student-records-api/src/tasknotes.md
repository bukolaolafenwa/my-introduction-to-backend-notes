==========================================
NEW TASK: STUDENT-RECORDS-API TASK
==========================================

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
# Part 2: Create the controller

## Step 5: Create the controller file

Inside `src`, create a folder named `controllers`.

Inside it, create:
bookController.ts

## Step 6: Add the imports

In `bookController.ts`:

1. Import the `Request` and `Response` types from Express.
2. Import the default `Book` model from:
   ../models/Book.js
   

> The source file is named `Book.ts`. The import uses `.js` because your project uses `"module": "NodeNext"`.

## Step 7: Create `getBooks`

1. Create and export an asynchronous function named `getBooks`.
2. Give it two parameters:
   - `_req`, with the type `Request`.
   - `res`, with the type `Response`.
3. Give the function the return type `Promise<void>`.

The `req` parameter represents the request. It is not used in this task.

## Step 8: Retrieve the books
Inside `getBooks`:

1. Add a `try` block.
2. Call `Book.find()` to retrieve all books.
3. Use `await` to wait for the query.
4. Store the result in a constant named `books`.

## Step 9: Send the response
Still inside the `try` block:

1. Use `res.status()` to set the status to **200**.
2. Use `.json()` to send `books`.

If there are no books, the model returns an empty array, so the response should be:
[]


## Step 10: Handle errors
Add a `catch` block after the `try` block.

If the query fails:

1. Print a useful message and the error in the terminal.
 console.error("Could not retrieve books:", error);
2. Send status **500** with this JSON response:
   {
     "message": "Could not retrieve books."
   }


---

# Part 3: Create the router

## Step 11: Create the route file

Inside `src`, create a folder named `routes`.

Inside it, create:
bookRoutes.ts


## Step 12: Add the imports
In `bookRoutes.ts`:

1. Import `Router` from `"express"`.
2. Import `getBooks` from:
   ../controllers/bookController.js


## Step 13: Define and export the router
1. Call `Router()` and store the result in a constant named `router`.
2. Use `router.get()` to connect the path `/` to `getBooks`.
3. Pass `getBooks` as the second argument **without calling it**.
4. Export `router` as the default export.

The path is `/` inside this router because you will mount the router at `/books` in the server.

---

# Part 4: Mount the router in the server

## Step 14: Import the router
Open `src/server.ts`.

Import the default router as `bookRoutes` from:
./routes/bookRoutes.js


## Step 15: Mount the router
After creating the Express app, use `app.use()` to mount `bookRoutes` at:
/books


The paths now combine like this:
Server mount path:  /books
Router path:        /
Full endpoint:      /books


Keep your existing database connection and `startServer()` code. The server should still start listening **after** the database connection succeeds.

---

# Part 5: Test the endpoint

## Test 1: Start the application

Make sure MongoDB is available, then run:
npm run dev


Check that the terminal displays the successful database connection and server address.

## Test 2: Request the books

In Postman, Thunder Client, or your browser, send:
GET http://localhost:3000/books


If your `.env` file uses a different `PORT`, use that port instead.

### If the collection contains books

You should receive status **200** and an array similar to:
[
  {
    "_id": "a-mongodb-generated-id",
    "title": "Things Fall Apart",
    "author": "Chinua Achebe",
    "year": 1958
  }
]


Your book’s `_id` will be different, and Mongoose may return additional fields.

### If the collection is empty

You should receive status 200 and:
[]

An empty array means the route worked, but no books were found in the connected collection.

## Test 3: Check TypeScript

Run:
npm run build

The project should compile without TypeScript errors.

---

## Check your understanding

1. What does the `Book` model do?
2. Which file calls `Book.find()`?
3. What is the job of `getBooks`?
4. Why does the router use `/` while the client requests `/books`?
5. What does `app.use("/books", bookRoutes)` do?
6. What response should be sent if the query fails?







======================
CREATE BOOK RECORDS
======================
# Additional task: Create and save a book record

Your Classroom Library API already has a `GET /books` endpoint. It retrieves books stored in MongoDB.

Your new task is to add a `POST /books` endpoint. This endpoint will receive details about a book, save the book in MongoDB, and return the saved book to the client.

Continue working in your existing project. You do not need to create another project or delete your `getBooks` function.

## What the completed endpoint should do

A client sends:
POST /books

With this JSON body:
{
  "title": "Things Fall Apart",
  "author": "Chinua Achebe",
  "year": 1958
}

Your API should:

1. Read the three values from the request body.
2. Use the `Book` model to save the book in MongoDB.
3. Return the saved book as JSON with status 201 Created.

Afterward, a request to `GET /books` should include the new book.

---

# Project files

Continue using this structure:
src/
├── config/
│   └── database.ts
├── models/
│   └── Book.ts
├── controllers/
│   └── bookController.ts
├── routes/
│   └── bookRoutes.ts
└── server.ts


| File                | What you will do                                           |
|---------------------|------------------------------------------------------------|
| `Book.ts`           | Check the existing schema and model.                       |
| `bookController.ts` | Add a function that creates a book.                        |
| `bookRoutes.ts`     | Add a route that calls the new function.                   |
| `server.ts`         | Check that JSON middleware and the book router are set up. |

---

# Part 1: Check your existing files

## Step 1: Check the Book model
Open `src/models/Book.ts`.

Confirm that your schema contains these fields:

| Field    | Mongoose type | Requirement |
|----------|---------------|-------------|
| `title`  | `String`      | Required    |
| `author` | `String`      | Required    |
| `year`   | `Number`      | Required    |

Also confirm that:
1. You created a model named `Book` from the schema.
2. The `Book` model is exported as the default export.

Keep the existing model. You will import and use it in the controller.

## Step 2: Check JSON middleware

Open `src/server.ts`.

Confirm that you have:
app.use(express.json());

This line must appear **before** the line that mounts your book router:
app.use("/books", bookRoutes);

The middleware allows Express to read the JSON sent by the client and place it in `req.body`.

---

# Part 2: Create the controller function
## Step 3: Open the controller

Open:
src/controllers/bookController.ts

Keep the existing `getBooks` function. Add the new function below it.

## Step 4: Check the imports

At the top of the controller file:

1. Make sure `Request` and `Response` are imported as types from Express.
2. Make sure the `Book` model is imported from:
   ../models/Book.js
3. Import `mongoose` from `"mongoose"` so you can identify Mongoose validation errors.

> If an import is already in the file, do not add it a second time.

--------
## Step 5: Define `createBook`

Create and export an asynchronous function named `createBook`.
The function should:

1. Receive `req`, typed as `Request`.
2. Receive `res`, typed as `Response`.
3. Have the return type `Promise<void>`.

You may use an arrow function or a function declaration.

## Step 6: Read the request body

Inside `createBook`:

1. Add a `try` block.
2. Inside the `try` block, read `title`, `author`, and `year` from `req.body`.
3. Use an empty object as a fallback if `req.body` is `null` or `undefined`.

Hint:
const { title, author, year } = req.body ?? {};


## Step 7: Save the book
Still inside the `try` block:

1. Call the `Book` model’s `create()` method.
2. Pass an object containing `title`, `author`, and `year`.
3. Put `await` before the call so the function waits for the save.
4. Store the returned book in a constant named `newBook`.

Hint: The method is:
Book.create()


## Step 8: Send a successful response

After the book is saved:

1. Set the HTTP status to 201.
2. Send `newBook` as JSON.

The saved book should include its generated `_id`.

---

# Part 3: Handle errors

## Step 9: Add a `catch` block

After the `try` block, add a `catch` block. Type the caught error as `unknown`.

## Step 10: Handle a validation error

Inside the `catch` block:

1. Check whether the error is an instance of `mongoose.Error.ValidationError`.
2. If it is, send status 400 with:
   {
     "message": "Invalid book data."
   }
   

3. Use `return` to stop the function after sending the response.

This should happen, for example, when the client omits a required `title`.

## Step 11: Handle an unexpected error

If the error is not a Mongoose validation error:

1. Print `Could not create the book:` and the error in the terminal.
2. Send status **500** with:
   {
     "message": "Could not create the book."
   }
   
NEXT:
1. Set the HTTP status to 500.
2. Send "Could not create the book." as JSON.


---

# Part 4: Add the POST route

## Step 12: Open the router

Open:
src/routes/bookRoutes.ts

Keep the existing `GET` route.

## Step 13: Import the controller

Add `createBook` to the existing import from `bookController.js`.

You should now import both:

- `getBooks`
- `createBook`

## Step 14: Connect the route

1. Use `router.post()` to create a route for `/`.
2. Pass `createBook` as the second argument.
3. Pass the function **without calling it**.
4. Keep the router’s default export.

Your server already mounts the router at `/books`:
Server mount path: /books
Router path:       /
Full endpoint:     POST /books


---

# Part 5: Run and test

## Step 15: Start the application

Make sure MongoDB is available, then run:
npm run dev


Wait for the terminal to show that MongoDB connected and the server started.

## Step 16: Create the first book

In Postman or Thunder Client:

1. Create a new request.
2. Choose the **POST** method.
3. Enter:
   http://localhost:3000/books
   

   If your application uses a different port, use that port instead.

4. Select **Body → raw → JSON**.
5. Enter:
   {
     "title": "Things Fall Apart",
     "author": "Chinua Achebe",
     "year": 1958
   }
   

6. Click **Send**.

### Expected result

The API should return status **201 Created** and a response similar to:
{
  "_id": "a-mongodb-generated-id",
  "title": "Things Fall Apart",
  "author": "Chinua Achebe",
  "year": 1958
}


Your `_id` will be different, and the response may include additional fields.

## Step 17: Confirm the book was saved

Send:
GET http://localhost:3000/books


Expected result: Status 200 and an array containing the book you just created.

## Step 18: Test a missing title

Send another `POST /books` request with:
{
  "author": "Chinua Achebe",
  "year": 1958
}


Expected result: Status **400** and:
{
  "message": "Invalid book data."
}


The incomplete book should not be saved.

## Step 19: Create a second book

Send another `POST /books` request:
{
  "title": "Purple Hibiscus",
  "author": "Chimamanda Ngozi Adichie",
  "year": 2003
}


Then send `GET /books` again.

**Expected result:** The two valid books should appear in the array. You may also see books that were already in the database.

## Step 20: Check the build

Run:
npm run build

The application should compile without TypeScript errors.

---

## Check your understanding

1. Why must `express.json()` come before the book router?
2. Where does `createBook` get the title, author, and year?
3. What does `await Book.create()` do?
4. Why is the status code 201 used after creating a book?
5. What happens if a required field is missing?
6. What does the router do when it receives `POST /books`?
7. Why does the route use `/` inside the router but `/books` in Postman?



===================
CHECK YOUR DATABASE
===================
You can find the saved book in MongoDB Atlas by opening the database’s collections.
1. Sign in to MongoDB Atlas.
2. Open the project and cluster your application connects to.
3. On the cluster page, click Browse Collections.
4. Find the database name and select it.
5. Open the books collection.
6. Look under the Documents tab. You should see the book you created, including its _id.

The document should look similar to:

{
  "_id": "your-generated-id",
  "title": "Things Fall Apart",
  "author": "Chinua Achebe",
  "year": 1958
}
Mongoose normally uses books as the collection name for your model:
const Book = model("Book", bookSchema);
The database name depends on the connection string in your .env file. For example, if the URI specifies classroom_library, look for:

classroom_library
└── books

If you do not see the book, check that Atlas is showing the same project and cluster your application uses. Also check which database name is in your URI—if none was specified, the default may be test. Refresh the collections view and look there too.





====================
ADDITIONAL TASKS
====================
# Practice tasks: Read, update, and delete a book

Your Classroom Library API can already:

- Save a book using **`POST /books`**.
- Retrieve all books using **`GET /books`**.

In these tasks, you will add three more endpoints:

| Task | Method | Endpoint | Purpose |
|---|---|---|---|
| Task 1 | `GET` | `/books/:id` | Retrieve one book |
| Task 2 | `PATCH` | `/books/:id` | Update a book |
| Task 3 | `DELETE` | `/books/:id` | Delete a book |

You will continue using **Express, TypeScript, Mongoose, and MongoDB**.

---

## Before you begin

### Check your project files

Your project should have a structure similar to this:
classroom-library/
├── src/
│   ├── config/
│   │   └── database.ts
│   ├── models/
│   │   └── Book.ts
│   ├── controllers/
│   │   └── bookController.ts
│   ├── routes/
│   │   └── bookRoutes.ts
│   └── server.ts
├── .env
└── package.json


Keep your existing:

- `Book` model.
- `createBook` controller and `POST /books` route.
- `getBooks` controller and `GET /books` route.
- MongoDB connection and server setup.

### Create a test book

Start your application:
npm run dev

In Postman, send a POST request to:
http://localhost:3000/books


Select **Body → raw → JSON**, then send:
json
{
  "title": "Things Fall Apart",
  "author": "Chinua Achebe",
  "year": 1958
}


The response should contain an `_id`, for example:
{
  "_id": "507f1f77bcf86cd799439011",
  "title": "Things Fall Apart",
  "author": "Chinua Achebe",
  "year": 1958
}


Copy your own book’s `_id`. You will use it in the tasks below. Do not use the example ID unless it belongs to a book in your database.
If your server uses a port other than `3000`, use that port in all the test URLs.

---

# Task 1: Retrieve one book by ID

## Goal
When a client sends:
GET /books/:id

the API should find and return the book with that MongoDB ID.


========
## Part A: Create the controller function

Open:
src/controllers/bookController.ts

### Step 1: Check the imports

At the top of the file, make sure you have:

1. `Request` and `Response` imported as types from Express.
2. `mongoose` imported from `"mongoose"`.
3. The `Book` model imported from `../models/Book.js`.

Do not add an import twice if it is already present.

### Step 2: Define `getBookById`

1. Below your existing functions, create and export an asynchronous function named `getBookById`.
2. Give it a `req` parameter typed as:
   Request<{ id: string }>
   

3. Give it a `res` parameter typed as `Response`.
4. Give the function the return type `Promise<void>`.

### Step 3: Read and check the ID

Inside `getBookById`:

1. Read the `id` value from `req.params`.
2. Store it in a constant named `id`.
3. Use this Mongoose method to check the ID:
   mongoose.isObjectIdOrHexString(id)

4. If the ID is not valid:
   - Send HTTP status 400.
   - Send this JSON response:

     {
       "message": "Invalid book ID."
     }

   - Use `return` to stop the function.

### Step 4: Search for the book

After checking the ID:

1. Add a `try` block.
2. Inside it, call `Book.findById()` and pass `id`.
3. Use `await` to wait for the database query.
4. Store the result in a constant named `book`.

### Step 5: Handle a book that does not exist

Still inside the `try` block:

1. Check whether `book` is missing.
2. If it is missing:
   - Send status **404**.
   - Send:
     {
       "message": "Book not found."
     }


   - Use `return` to stop the function.

### Step 6: Return the book

If the book exists:

1. Set the response status to 200.
2. Send `book` as JSON.

### Step 7: Handle a database error

Add a `catch` block after the `try` block.

1. Print the error in the terminal.
2. Send status 500 with:
   {
     "message": "Could not retrieve the book."
   }

## Part B: Add the route

Open:
src/routes/bookRoutes.ts


1. Add `getBookById` to the existing controller import.
2. Create a `GET` route for `/:id`.
3. Pass `getBookById` as the route handler.
4. Keep your existing routes and default router export.

Because the router is mounted at `/books`, the full endpoint is:
GET /books/:id

## Part C: Test the endpoint

### Test 1: Retrieve an existing book

In Postman:

1. Select GET.
2. Enter:
   http://localhost:3000/books/<book-id>
   

3. Replace `<book-id>` with the `_id` you copied.
4. Click Send.

Expected result: Status **200** and the matching book as JSON.

### Test 2: Use an invalid ID

Send:
GET http://localhost:3000/books/abc


Expected result:** Status **400** and:
{
  "message": "Invalid book ID."
}


### Test 3: Use a valid ID that does not exist

Send a request using a valid 24-character hexadecimal ID that is not in your database.

**Expected result:** Status **404** and:
{
  "message": "Book not found."
}


---


==============
UPDATE A BOOK
==============

# Task 2: Update a book
## Goal

When a client sends:
PATCH /books/:id

the API should update one or more fields of the matching book.

For this task, the client may update only:

- `title`
- `author`
- `year`

A client who sends only a new title should not change the author or year.

## Part A: Create the controller function

Open `src/controllers/bookController.ts`.

### Step 1: Define `updateBook`

1. Create and export an asynchronous function named `updateBook`.
2. Type the request parameter as:
   Request<{ id: string }>
   

3. Type the response parameter as `Response`.
4. Give the function the return type `Promise<void>`.

### Step 2: Read and validate the ID

1. Read `id` from `req.params`.
2. Check the ID with `mongoose.isObjectIdOrHexString(id)`.
3. If the ID is invalid:
   - Send status 400.
   - Send:
     {
       "message": "Invalid book ID."
     }

   - Stop the function with `return`.

### Step 3: Prepare the update

### Step 3: Read the request body and prepare the update

A client may want to update just one part of a book. For example, they may send a new `title` without sending an `author` or `year`.

Your controller must build an update object that contains only the allowed fields the client actually sent.

Inside the `updateBook` function, after validating the ID, do the following:

1. Read `title`, `author`, and `year` from `req.body`.

   Use an empty object as a fallback if the request body is missing:
   const { title, author, year } = req.body ?? {};
  

2. Create a constant named `updates` and give it an empty object as its starting value.

3. Tell TypeScript that `updates` can have these optional properties:

   | Property | Type     |
   |----------|----------|
   | `title`  | `string` |
   | `author` | `string` |
   | `year`   | `number` |

   Hint: Use `?` to mark each property as optional:
   title?: string;
   

4. Check whether the client supplied `title`:

   - If `title` is not `undefined`, add it to `updates`.
   - If it is `undefined`, do not add it.

5. Repeat the same check for `author`.

6. Repeat the same check for `year`.


8. Check whether `updates` is still empty.

   Hint:
   Object.keys(updates).length
   
   This tells you how many properties the object contains.

9. If `updates` is empty:

   - Send status 400.
   - Send this JSON response:
     {
       "message": "Provide at least one field to update."
     }
     

   - Use `return` to stop the function.

10. If `updates` contains at least one field, continue to the next step, where you will pass it to `Book.findByIdAndUpdate()`.

### Example 1: One field supplied

If the client sends:
{
  "title": "Things Fall Apart: Updated Edition"
}


your `updates` object should contain only:
{
  title: "Things Fall Apart: Updated Edition"
}


The book’s existing `author` and `year` should stay unchanged.


### Step 4: Find and update the book

Inside a `try` block:

1. Call `Book.findByIdAndUpdate()`.
2. Pass the book ID as the first argument.
3. Pass the update object as the second argument.
4. Pass an options object as the third argument.
5. Set the options so that:
   - Mongoose returns the updated book.
   - Mongoose runs applicable validation on the update.
6. Use `await` and store the result in a constant named `updatedBook`.

Hint: Look at the Mongoose options `returnDocument: "after"` and `runValidators: true`.

### Step 5: Handle the result

1. If `updatedBook` is missing, return status 404 with:
   {
     "message": "Book not found."
   }

2. If the book was updated, return `updatedBook` as JSON with status 200.

### Step 6: Handle errors

Add a `catch` block:

1. If the error is a Mongoose validation error, return status 400 with:
   {
     "message": "Invalid book data."
   }

2. For any unexpected error, print the error in the terminal and return status 500 with:
   {
     "message": "Could not update the book."
   }
   

## Part B: Add the route

In `src/routes/bookRoutes.ts`:

1. Add `updateBook` to the controller import.
2. Use `router.patch()` to create a route for `/:id`.
3. Pass `updateBook` as the handler.
4. Keep the existing routes.

## Part C: Test the endpoint

### Test 1: Update the title

In Postman:

1. Select **PATCH**.
2. Enter:
   http://localhost:3000/books/<book-id>
   

3. Replace `<book-id>` with your saved book’s `_id`.
4. Select **Body → raw → JSON**.
5. Send:
   {
     "title": "Things Fall Apart: Updated Edition"
   }

Expected result:** Status **200** and the updated book.

### Test 2: Check the saved change

Send:
GET /books/<book-id>

Expected result:** The title is updated. The author and year remain unchanged.

### Test 3: Send an empty update

Send a `PATCH` request with:
{}

Expected result:** Status 400** and:
{
  "message": "Provide at least one field to update."
}


### Test 4: Use an invalid ID

Send `PATCH /books/abc` with a valid title.

**Expected result:** Status **400** and the invalid-ID message.

---




==================
DELETE TASK
==================
# Task 3: Delete a book

## Goal

When a client sends:
DELETE /books/:id

the API should remove the matching book from MongoDB.

## Part A: Create the controller function

Open `src/controllers/bookController.ts`.

### Step 1: Define `deleteBook`

1. Create and export an asynchronous function named `deleteBook`.
2. Type the request parameter as:
   Request<{ id: string }>

3. Type the response parameter as `Response`.
4. Give the function the return type `Promise<void>`.

### Step 2: Read and validate the ID

1. Read `id` from `req.params`.
2. Check it using `mongoose.isObjectIdOrHexString(id)`.
3. If it is invalid:
   - Return status 400.
   - Send:
     {
       "message": "Invalid book ID."
     }
     

### Step 3: Find and delete the book

Inside a `try` block:

1. Call `Book.findByIdAndDelete()` and pass `id`.
2. Use `await`.
3. Store the result in a constant named `deletedBook`.

### Step 4: Handle the result

1. If `deletedBook` is missing, return status 404 with:
   {
     "message": "Book not found."
   }
   

2. If the book was deleted, return status 200 with:
   {
     "message": "Book deleted successfully."
   }


### Step 5: Handle an error

Add a `catch` block.

1. Print the error in the terminal.
2. Return status 500 with:
   {
     "message": "Could not delete the book."
   }

## Part B: Add the route

In `src/routes/bookRoutes.ts`:

1. Add `deleteBook` to the controller import.
2. Use `router.delete()` to create a route for `/:id`.
3. Pass `deleteBook` as the handler.
4. Keep the existing routes.

## Part C: Test the endpoint

1. Create a test book using `POST /books`.
2. Copy its `_id`.
3. Send a **DELETE** request to:

   ```text
   http://localhost:3000/books/<book-id>
   ```

4. Check that the API returns status **200** and:

   ```json
   {
     "message": "Book deleted successfully."
   }
   ```

5. Send `GET /books/<book-id>` using the same ID.
6. Check that the API returns status **404**.
7. Send `DELETE /books/abc` and check that it returns **400**.

---

# Final check

Your router should now connect these requests to their controllers:

| Method | Router path | Full endpoint | Controller |
|---|---|---|---|
| `POST` | `/` | `/books` | `createBook` |
| `GET` | `/` | `/books` | `getBooks` |
| `GET` | `/:id` | `/books/:id` | `getBookById` |
| `PATCH` | `/:id` | `/books/:id` | `updateBook` |
| `DELETE` | `/:id` | `/books/:id` | `deleteBook` |

Run:

```bash
npm run build
```

Then test each endpoint while your application is running.

## Check your understanding

1. Where does the controller get the book ID?
2. What is the difference between an invalid ID and a valid ID that does not match a book?
3. Why should `PATCH` leave fields that were not supplied unchanged?
4. Why do we enable validation during the update?
5. What does `findByIdAndDelete()` return when no book is found?




===============
REPLACE BOOK
===============
# Practice task: Replace a book using PUT

Your Classroom Library API already uses **`PATCH /books/:id`** to update selected fields. Now add a **`PUT /books/:id`** endpoint.

For this exercise:

- PATCH allows the client to send one or more editable fields.
- PUT requires the client to send **all three** editable fields: `title`, `author`, and `year`.

The book’s MongoDB `_id` must stay the same.

## Example request

A client sends:
PUT /books/<book-id>


With this JSON body:
{
  "title": "Things Fall Apart: New Edition",
  "author": "Chinua Achebe",
  "year": 2024
}


The API should find the book, replace its three editable fields with the supplied values, and return the updated book.

---

# Part 1: Create the controller

Open:
src/controllers/bookController.ts


## Step 1: Check the imports

Make sure the file imports:

1. `Request` and `Response` as types from Express.
2. `mongoose` from `"mongoose"`.
3. The `Book` model from `../models/Book.js`.

Do not add an import again if it already exists.

## Step 2: Define `replaceBook`

1. Create and export an asynchronous function named `replaceBook`.
2. Give it a request parameter typed as:
   Request<{ id: string }>

3. Give it a response parameter typed as `Response`.
4. Give the function the return type `Promise<void>`.

## Step 3: Read and validate the ID

Inside `replaceBook`:

1. Read `id` from `req.params.id`.
2. Use `mongoose.isObjectIdOrHexString(id)` to check the ID.
3. If the ID is invalid:
   - Return status 400.
   - Send:
     {
       "message": "Invalid book ID."
     }
     

   - Use `return` to stop the function.

## Step 4: Read and check the request body

1. Read `title`, `author`, and `year` from `req.body`.
2. Use `req.body ?? {}` so your checks can run if the body is missing.
3. Check that:
   - `title` is a string and is not empty after trimming.
   - `author` is a string and is not empty after trimming.
   - `year` is a number and is a whole number.
4. If any of these checks fail, return status **400** with:
   {
     "message": "A valid title, author, and year are required."
   }
   

5. Stop the function after sending the error.

> Unlike the PATCH task, this PUT task requires all three fields, even when the client wants to change only one.

## Step 5: Find the book and update all its editable fields

Before this step, your controller should already have:

- Read the book’s `id` from `req.params.id`.
- Read `title`, `author`, and `year` from `req.body`.
- Checked that all three fields contain valid values.

Now use the `Book` model to find the book and update those fields.

### Instructions

1. After the request-body checks, create a `try` block.

2. Inside the `try` block, create a constant named `replacedBook`.

3. Assign the result of `Book.findByIdAndUpdate()` to `replacedBook`.

4. Put `await` before `Book.findByIdAndUpdate()` so the function waits for the database operation.

5. Pass three arguments to `findByIdAndUpdate()`:

   irst argument: the book ID

   Pass `id`. This tells Mongoose which book to find.

   Second argument: an object containing the new values

   Add these three properties:

   - `title`: use `title.trim()`.
   - `author`: use `author.trim()`.
   - `year`: use the value stored in `year`.

   Pass only these fields. Do not include an `_id` sent in the request body.

   **Third argument: an options object**

   Add these two options:

   - `returnDocument: "after"` — return the book after the changes.
   - `runValidators: true` — run applicable Mongoose validation on the updated fields.

### Structure to complete

Use this outline to help you:
try {
  const replacedBook = await Book.findByIdAndUpdate(
    // 1. Pass the book ID here.

    // 2. Pass an object with title, author, and year here.

    // 3. Pass the options object here.
  );

  // In the next step, check whether replacedBook was found.
} catch (error: unknown) {
  // You will handle errors in Step 8.
}


### Example

If the client sends:

```json
{
  "title": "  Things Fall Apart: New Edition  ",
  "author": "  Chinua Achebe  ",
  "year": 2024
}
```

the values passed in the update object should be:

```ts
{
  title: "Things Fall Apart: New Edition",
  author: "Chinua Achebe",
  year: 2024
}
```

The book keeps its existing `_id`. After the query, `replacedBook` contains the updated book, or `null` if no book matched the ID..

## Step 6: Handle a missing book

If `replacedBook` is missing:

1. Return status **404**.
2. Send:
   {
     "message": "Book not found."
   }

3. Stop the function.

## Step 7: Return the updated book

If the book is found and updated:

1. Return status **200**.
2. Send `replacedBook` as JSON.

## Step 8: Handle errors

Add a `catch` block:

- If the error is a Mongoose validation error, return status **400** with:
  {
    "message": "Invalid book data."
  }
  

- For an unexpected database or server error, print the error and return status **500** with:
  {
    "message": "Could not replace the book."
  }
  

---

# Part 2: Add the route

Open:
src/routes/bookRoutes.ts


1. Add `replaceBook` to the existing import from the controller.
2. Use `router.put()` to create a route for `/:id`.
3. Pass `replaceBook` as the handler without calling it.
4. Keep all existing routes.

Because the router is mounted at `/books`, the full endpoint will be:
PUT /books/:id


---

# Part 3: Test the endpoint

## Test 1: Replace a book’s editable details

1. Start the application:
   npm run dev
   

2. Send `GET /books` and copy the `_id` of a book.
3. In Postman, select **PUT**.
4. Enter:
   http://localhost:3000/books/<book-id>
   

5. Replace `<book-id>` with the copied ID.
6. Select **Body → raw → JSON**.
7. Send:
   {
     "title": "Things Fall Apart: New Edition",
     "author": "Chinua Achebe",
     "year": 2024
   }
   

**Expected result:** Status **200** and the book with the supplied title, author, and year. Its `_id` remains unchanged.

## Test 2: Omit a required field

Send a PUT request with:
{
  "title": "New Title"
}


**Expected result:** Status **400**, because `author` and `year` are missing.

## Test 3: Use an invalid ID

Send a PUT request to:
/books/abc

**Expected result:** Status **400** and the invalid-ID message.

## Test 4: Use an ID that does not match a book

Send a PUT request with a valid MongoDB ID that does not exist in the database.

**Expected result:** Status **404** and the “Book not found” message.

## Test 5: Confirm the saved changes

Send:
GET /books/<book-id>


**Expected result:** The saved book contains the values supplied in the successful PUT request.

## Check your understanding

1. Why must the client send all three fields for this PUT task?
2. How is this different from your PATCH endpoint?
3. Why should the client not change the book’s `_id`?
4. What is the purpose of `runValidators: true`?
5. Why do we check whether `replacedBook` is missing?



