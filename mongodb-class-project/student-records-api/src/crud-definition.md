CRUD OPERATIONS:

CRUD operations are central to working with a database. CRUD describes the four basic things an application does with stored data:

- Create a record.
- Read a record.
- Update a record.
- Delete a record.

HTTP methods are used by a client to make requests to an API. The API can then perform the corresponding CRUD operation in the database.

In your Classroom Library project, the relationship might look like this:

| Database operation | HTTP method | Example endpoint | What it does            |
|--------------------|-------------|------------------|-------------------------|
| Create             | `POST`      | `/books`         | Adds a book             |
| Read               | `GET`       | `/books` or `/books/:id` | Retrieves books |
| Update             | `PATCH`     | `/books/:id`     | Changes part of a book  |
| Delete             | `DELETE`    | `/books/:id`     | Removes a book          |

For example, a user sends a `POST /books` request. Express directs it to the controller, and the controller uses the Mongoose model to **create** a book in MongoDB.

A database can be used without an HTTP API—for example, from a script. But when you build a web API, HTTP methods give clients a way to request CRUD operations.







=============================================
# Lesson: CRUD operations and HTTP methods

In this lesson, you will learn how an application uses an API to create, read, update, and delete data in MongoDB.

We will use a Classroom Library API as our example. The API will help a school keep records of its books.

## Learning objectives

By the end of the lesson, you should be able to:

1. Explain what CRUD means.
2. Identify common HTTP methods.
3. Explain how an API request reaches a MongoDB database.
4. Use a Mongoose model to work with book records.
5. Build and test a simple API using a model, controller, routes, and server.

-----------
## 1. What is CRUD?

CRUD describes four common operations performed on stored data.

| Letter | Operation | Meaning              | Library example |
|--------|-----------|----------------------|-----------------|
| C      | Create    | Add new data         | Add a book      |
| R      | Read      | Retrieve data        | View books      |
| U      | Update    | Change existing data | Correct a book’s title |
| D      | Delete    | Remove data          | Remove a book   |

Imagine the library has this book in its database:
{
  "title": "Things Fall Apart",
  "author": "Chinua Achebe",
  "year": 1958
}


The school may **create** this record, read it later, update it if there is a mistake, or delete it when it is no longer needed.


------------
## 2. What are HTTP methods?

An application, such as a website or mobile app, communicates with a backend API by sending HTTP requests. Each request has a method that describes the kind of action requested.

These are common methods for a CRUD API:

| HTTP method | Common CRUD operation | Example               |
|-------------|-----------------------|-----------------------|
| `POST`      | Create                | Add a new book        |
| `GET`       | Read                  | View books            |
| `PATCH`     | Update                | Change part of a book |
| `DELETE`    | Delete                | Remove a book         |

For example:
GET /books

This asks the API to return the books. Express matches the method and path to a route, which runs the appropriate handler. [Express routing documentation](https://expressjs.com/en/guide/routing/)

HTTP methods describe **requests to the API**. CRUD describes **operations on data**. An API connects the two.


------------
## 3. How a request reaches the database

In our project, a request passes through several parts:
Client → Route → Controller → Model → MongoDB


The result then travels back to the client as a response.

For example, when someone requests `GET /books`:

1. The **client** sends the request.
2. The **route** recognizes `GET /books`.
3. The **controller** runs the function responsible for retrieving books.
4. The **model** provides a way to query the books collection.
5. **MongoDB** returns the stored records.
6. The controller sends the records back as JSON.

| Part        | Responsibility                                                    |
|-------------|-------------------------------------------------------------------|
| **Server**  | Sets up Express, connects to MongoDB, and starts the application. |
| **Route**   | Matches a request’s method and path to a controller function.     |
| **Controller** | Handles the request, calls the model, and sends a response.    |
| **Model**   | Defines the book data and provides methods for working with it.   |
| **MongoDB** | Stores the book records.                                          |



----------------
## 4. Our classroom library data

Each book will have three fields:

| Field.   | Type      | Example               |
|----------|-----------|-----------------------|
| `title`  | String    | `"Things Fall Apart"` |
| `author` | String    | `"Chinua Achebe"`     |
| `year`   | Number    | `1958`                |

MongoDB also gives each saved book an **`id`**. The ID helps us find one particular book when we want to read, update, or delete it.

A saved book may look like this:
{
  "_id": "507f1f77bcf86cd799439011",
  "title": "Things Fall Apart",
  "author": "Chinua Achebe",
  "year": 1958
}


The `_id` above is only an example. Your database will generate its own IDs.



---------------
## 5. CRUD with Mongoose

A Mongoose model gives us methods for working with records. Assuming we have a `Book` model, here are some examples:

### Create

Add a book:

```ts
const book = await Book.create({
  title: "Things Fall Apart",
  author: "Chinua Achebe",
  year: 1958
});


### Read

Find all books:
const books = await Book.find();


Find one book by its ID:
const book = await Book.findById(id);


### Update
Update a book by its ID:
const book = await Book.findByIdAndUpdate(
  id,
  { title: "A New Title" },
  { returnDocument: "after", runValidators: true }
);


The options ask Mongoose to return the updated book and run applicable validation on the update.


### Delete
Delete a book by its ID:
const book = await Book.findByIdAndDelete(id);


The methods that look up a book by ID can return `null` if there is no matching book, so the controller should check for that. [Mongoose model documentation](https://mongoosejs.com/docs/api/model.html)

> These snippets illustrate the database operations. In the project, place them inside controller functions and handle errors before sending a response.

## 6. Planning the API

We can use the following endpoints for the library:

| Method | Endpoint     | Action                     |
|--------|--------------|----------------------------|
| `POST` | `/books`     | Add a book                 |
| `GET`  | `/books`     | View all books             |
| `GET`  | `/books/:id` | View one book              |
| `PATCH`| `/books/:id` | Update part of a book      |
| `DELETE`| `/books/:id`| Delete a book              |

In an endpoint such as `/books/:id`, `:id` is a **route parameter**. When making a request, replace it with the actual ID:
GET /books/507f1f77bcf86cd799439011

In an Express controller, the ID can be read from `req.params.id`.



=================
## 7. HTTP status codes

An API sends a status code to help the client understand the result.

| Status | Meaning | Example |
|---|---|---|
| `200` | Successful | Books were retrieved |
| `201` | Created | A new book was saved |
| `400` | Bad request | A required field is missing or an ID is invalid |
| `404` | Not found | No book exists with the given valid ID |
| `500` | Server error | An unexpected database error occurred |

---

# Student tasks

## Task 1: Check your understanding

Answer these questions in your own words:

1. What does each letter in CRUD stand for?
2. What is the difference between a CRUD operation and an HTTP method?
3. Which HTTP method would you use to request a list of books?
4. What is the role of a controller?
5. Why does a saved book need an `_id`?

## Task 2: Create the project structure

Use the TypeScript and Express project setup from the previous lesson. Organize your `src` folder as follows:

src/
├── models/
│   └── Book.ts
├── controllers/
│   └── bookController.ts
├── routes/
│   └── bookRoutes.ts
└── server.ts


Your server should:

1. Load `MONGODB_URI` and `PORT` from `.env`.
2. Use `express.json()` to read JSON request bodies.
3. Mount the book router at `/books`.
4. Connect to MongoDB before it starts listening for requests.
5. Display an error if the database connection fails.

**Reminder:** With your `"module": "NodeNext"` setting, use `.js` in imports between your own files—for example, `../models/Book.js`.

## Task 3: Create the model

In `src/models/Book.ts`:

1. Create a Mongoose schema with `title`, `author`, and `year`.
2. Make all three fields required.
3. Use `String` for `title` and `author`, and `Number` for `year`.
4. Create and export a model called `Book`.

## Task 4: Add and view books

### A. Create a book

Create a controller function called `createBook` and connect it to `POST /books`.

The function should:

1. Read `title`, `author`, and `year` from the request body.
2. Save the book using the `Book` model.
3. Return the saved book as JSON with status `201`.
4. Return status `400` and a JSON error message for invalid book data.
5. Return status `500` for an unexpected server or database error.

Test it with this JSON body:

```json
{
  "title": "Things Fall Apart",
  "author": "Chinua Achebe",
  "year": 1958
}
```

### B. View all books

Create a controller function called `getBooks` and connect it to `GET /books`.

The function should:

1. Retrieve all books using the `Book` model.
2. Return them as a JSON array with status `200`.
3. Return `[]` when there are no books.
4. Return status `500` and a JSON error message if the query fails.

## Task 5: Complete CRUD

Add the following controller functions and routes:

| Function | Route | Expected result |
|---|---|---|
| `getBookById` | `GET /books/:id` | Return one book |
| `updateBook` | `PATCH /books/:id` | Update the supplied fields and return the updated book |
| `deleteBook` | `DELETE /books/:id` | Delete the book and return a success message |

For each route:

- Return `400` if the ID is invalid.
- Return `404` if the ID is valid but no matching book exists.
- Return `500` for an unexpected server or database error.

For the update route, also return `400` if the supplied book data fails validation.

## Task 6: Test your API

Use Postman, Thunder Client, or another API testing tool.

1. **Create:** Send two different books to `POST /books`. Check for status `201`.
2. **Read all:** Send `GET /books`. Check that both books appear.
3. **Read one:** Copy one book’s `_id` and use it in `GET /books/:id`.
4. **Update:** Send a `PATCH` request for that ID with a new title. Check that the response contains the changed title.
5. **Delete:** Send a `DELETE` request for that ID. Then request the same book again and check for status `404`.
6. **Check errors:** Try creating a book without a title and requesting a book with an invalid ID. Check that both requests return status `400`.

**Reflection:** Trace one request—for example, `POST /books`—from the client through the route, controller, model, and database. What does each part contribute?