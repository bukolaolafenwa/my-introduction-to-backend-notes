import express from "express";

const app = express();

app.use(express.json());


interface Product {
    id: number;
    category: string;
    name: string;
    price: number;
};


const products: Product[] = [
    { id: 1, category: "electronics", name: "laptop", price: 350000 },
    { id: 2, category: "electronics", name: "keyboard", price: 15000 },
    { id: 3, category: "furniture", name: "desk", price: 75000 },
]

app.get("/products/:category/:id", (req, res) => {
    const category = req.params.category;
    const id = Number(req.params.id);

    const product = products.find(p => p.category === category && p.id === id);

    if (!product) {
        res.status(404).json({
            "message":"Product not found."
        });
        return;
    }

    res.status(200).json(product);

});



app.listen(4900, () => {
  console.log("Server is running on http://localhost:4900")
});





// WITH MULTIPLE PARAMETERS:
// ## Student Task — Find a Product Using Two Route Parameters

// Create an Express API that retrieves a product from an array using its **category** and **ID**. For example, `GET /products/electronics/1` should return the laptop, while `GET /products/furniture/1` should return the desk. Both products have ID `1`, so your search must check **both values**.

// ### Part 1 — Set up the server and product data

// 1. In your Express project, create `src/find-product.ts`.
// 2. Import `express` from `"express"` and call `express()` to create an app named `app`.
// 3. Create an array named `products`. Each product should have four properties. Store `id` and `price` as numbers.

//    | `id` | `category`    | `name`   | `price`  |
//    | -----| --------------| --- -----| -------- |
//    | `1`  | `electronics` | Laptop   | `350000` |
//    | `2`  | `electronics` | Keyboard | `15000`  |
//    | `1`  | `furniture`   | Desk     | `75000`  |

// ### Part 2 — Find the product

// 1. Create a `GET /products/:category/:id` route with `req` and `res` as the handler parameters.
// 2. Inside the handler, read the category from `req.params.category`. Read the ID from `req.params.id` and use `Number()` to convert it before comparing it with the numeric IDs in the array.
// 3. Use `.find()` to search the `products` array. Use `&&` so a product matches only when **its category equals the requested category** and its ID equals the requested ID. Store the result in a constant named `product`.
// 4. If no matching product is found, send **`404 Not Found`** with the JSON response `{"message":"Product not found."}`. Add `return;` immediately after sending it.
// 5. After the `if` block, send `200 OK` and return the matching product object as JSON. Include its `id`, `category`, `name`, and `price`.
// 6. Start the server on port `4900`.

// ----------------
// ### Part 3 — Test in Postman

// Run the file from your project folder.
// npx tsx src/find-product.ts


// In Postman, select **GET**, leave the request body empty, and test the following URLs.

// | URL                                            | Expected status   | Expected response |
// | -----------------------------------------------| ----------------| --- |
// | `http://localhost:4900/products/electronics/1` | `200 OK`        | `{"id":1,"category":"electronics","name":"Laptop","price":350000}` |
// | `http://localhost:4900/products/furniture/1`   | `200 OK`        | `{"id":1,"category":"furniture","name":"Desk","price":75000}` |
// | `http://localhost:4900/products/furniture/2`   | `404 Not Found` | `{"message":"Product not found."}` |

// ### Check your understanding

// 1. Why do `/products/electronics/1` and `/products/furniture/1` return different products even though both URLs contain ID `1`?
// 2. Why does `/products/furniture/2` return `404` even though the array contains a product with ID `2`?
// 3. Where does the `price` in the response come from?

// å