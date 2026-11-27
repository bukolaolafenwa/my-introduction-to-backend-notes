// 1. Create a file named `calculator.ts` inside the `src` folder.
// 2. Create a function named `add` that accepts two parameters, `a` and `b`, both of type `number`.
// 3. Specify `number` as the function's return type.
// 4. Return the sum of the two parameters.
// 5. Call the function with the arguments `10` and `5`.
// 6. Use `console.log()` to display the result.
// 7. Run the file using:


// npx tsx src/calculator.ts

// Expected output
// 15

function add (a: number, b: number): number {
    return a + b;
}

console.log(add(10, 5));
