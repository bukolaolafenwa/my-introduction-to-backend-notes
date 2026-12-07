import express from "express";


const app = express();

app.use(express.json());

app.post("/products", (req, res) => {
    const { name, price } = req.body ?? {};

    if (typeof name !== "string" || name.trim() === "") {
        res.status(400).json(
            {
              message:  "Product name is required."
            });
        return;
    };

    if (typeof price !== "number" || price <= 0) {
        res.status(400).json(
            {
              message:  "Price must be a positive number."
            });
        return;
    };

    res.status(200).json({
       message: "Valid product data received.",
       name,
       price
    });
});


app.listen(4900, () => {
  console.log("Server is running on http://localhost:4900")
});


// ### Practice task 4 — Validate a product's details

// Create a POST route called `/products`.

// - Require a non-empty product name.
// - Require a price that is a number greater than zero.
// - Return 400 Bad Request if either condition fails.
// - Return 200 OK if the supplied information is valid.

// QUESTION:
// ## Practice Task 4 — Validate a Product’s Details

// Create a `POST /products` route that receives a product’s `name` and `price` from Postman. Validate both fields before sending a response.

// ### Part 1 — Build the route

// 1. In your Express project, create `src/product-validation.ts`.
// 2. Import `express`, create an app called `app`, and add `app.use(express.json())` before your route.
// 3. Create the `POST /products` route with `req` and `res` as the handler parameters. Use object destructuring to retrieve `name` and `price` from `req.body ?? {}`.
// 4. Validate the name first. Use `typeof` to check that `name` is a string. If it is a string, use `.trim()` to check whether it is empty or contains only spaces. If the name fails either check, return `400 Bad Request` with the JSON message `"Product name is required."` Use `return;` to stop the handler.
// 5. Validate the price next. Use `typeof` to check that `price` is a number, and check that it is greater than zero. If the price fails either check, return **`400 Bad Request`** with the JSON message `"Price must be a positive number."` Use `return;` to stop the handler.
// 6. If both fields pass validation, send `200 OK` with a JSON object containing `message`, `name`, and `price`. Set `message` to `"Valid product data received."` and use the `name` and `price` from the request.
// 7. Start the server on port `4900` and log `Server is running on port 4900`.

// ### Part 2 — Test in Postman

// If another server is using port `4900`, stop it with `Ctrl+C`. Then run:
// npx tsx src/product-validation.ts


// In Postman, send a **POST** request to `http://localhost:4900/products`. Select **Body → raw → JSON** and test each request body separately.
// ---------------------------------------------------------
// | Request body    | Expected status | Expected `message`|
// |----------------------|-----------------|-------------|
// | `{"name":"Laptop","price":350000}` | `200 OK` | `Valid product data received.` |
// | `{"price":350000}` | `400 Bad Request` | `Product name is required.` |
// | `{"name":"Laptop","price":-5000}` | `400 Bad Request` | `Price must be a positive number.` |
// | `{"name":"Laptop","price":"5000"}` | `400 Bad Request` | `Price must be a positive number.` |
// | `{}` | `400 Bad Request` | `Product name is required.` |

// For the successful request, also confirm that the response contains `"name": "Laptop"` and `"price": 350000`.

// ### Check your understanding

// 1. Why do we check that `name` is a string before calling `.trim()`?
// 2. Why does the route reject `"5000"` as a price?
// 3. When you send `{}`, why do you receive the name error first?

