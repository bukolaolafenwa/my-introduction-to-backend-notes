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

You should receive status **200** and:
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

Your new task is to add a **`POST /books`** endpoint. This endpoint will receive details about a book, save the book in MongoDB, and return the saved book to the client.

Continue working in your **existing project**. You do not need to create another project or delete your `getBooks` function.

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
3. Return the saved book as JSON with status **201 Created**.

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

**Hint:** The method is:
Book.create()


## Step 8: Send a successful response

After the book is saved:

1. Set the HTTP status to **201**.
2. Send `newBook` as JSON.

The saved book should include its generated `_id`.

---

# Part 3: Handle errors

## Step 9: Add a `catch` block

After the `try` block, add a `catch` block. Type the caught error as `unknown`.

## Step 10: Handle a validation error

Inside the `catch` block:

1. Check whether the error is an instance of `mongoose.Error.ValidationError`.
2. If it is, send status **400** with:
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


**Expected result:** Status **200** and an array containing the book you just created.

## Step 18: Test a missing title

Send another `POST /books` request with:
{
  "author": "Chinua Achebe",
  "year": 1958
}


**Expected result:** Status **400** and:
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

```bash
npm run build
```

The application should compile without TypeScript errors.

---

## Check your understanding

1. Why must `express.json()` come before the book router?
2. Where does `createBook` get the title, author, and year?
3. What does `await Book.create()` do?
4. Why is the status code **201** used after creating a book?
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



