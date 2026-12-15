import { Request, Response } from "express";
import mongoose from "mongoose";
import { Book } from "../models/Book.js";
import { ifError } from "node:assert";
// import { errorMonitor } from "node:events";


// get books
export const getBooks = async (req: Request, res: Response): Promise<void> => {
    try {
    const books = await Book.find();
    res.status(200).json(books);
    } catch (error: unknown) {
        console.error("Could not retrieve books:", error);
        res.status(500).json({"message": "Could not retrieve books."});
    }
};

// createbook
export const createBook = async (req: Request, res: Response): Promise<void> => {
    try {
        const { title, author, year } = req.body || {};
   const newBook = await Book.create({
            title,
            author,
            year
        });
        res.status(201).json(newBook);
    } catch (error: unknown) {
        if (error instanceof mongoose.Error.ValidationError) {
        res.status(400).json({
                 "message": "Invalid book data.",
                 error: error.message
            });
            return;
        }

        console.error("Could not create the book:", error);

        res.status(500).json({
            message: "Could not create the book."
        });
    }
};


// get book by id
export const getBookById = async (req: Request, res: Response): Promise<void> => {
    const id = req.params.id;
    if (!mongoose.isObjectIdOrHexString(id)) {
        res.status(400).json({
            "message": "Invalid book ID."
        })
        return;
    }

    try {
        const book = await Book.findById(id);

        if (!book) {
            res.status(404).json({
                 "message": "Book not found."
            });
            return;
        }

        res.status(200).json(book);
    } catch (error: unknown) {
        console.error("Could not retrieve the book.", error);

        res.status(500).json({
             "message": "Could not retrieve the book."
        });
        
    }
};



// update book - patch
export const updateBook = async (req: Request<{ id: string }>, res: Response): Promise<void> => {
    const id = req.params.id;

    if (!mongoose.isObjectIdOrHexString(id)) {
        res.status(400).json({
            "message": "Invalid book ID."
        })
        return;
    }

    const { title, author, year } = req.body || {};
    const updates: {
        title?: string;
        author?: string;
        year?: Number;

     } = {};

     if (title !== undefined) {
        updates.title = title;
     };

     if (author !== undefined) {
        updates.author = author;
     };

     if (year !== undefined) {
        updates.year = year;
     };

     if (Object.keys(updates).length === 0) {
        res.status(400).json({"message": "Provide at least one field to update."});
        return;
     }

     try {
     const updatedBook = await Book.findByIdAndUpdate(
        id,
        updates,
        {returnDocument: "after", runValidators: true}
     );

     if (!updatedBook) {
    res.status(404).json({
        "message": "Book not found."
    });
    return;
     }

      res.status(200).json(updatedBook);
     } 
     catch (error: unknown) {
        if (error instanceof mongoose.Error.ValidationError) {
            res.status(400).json({
                "message": "Invalid book data."
            });
            return;
        }

        console.error("Could not update the book.", error);

        res.status(500).json({
            message: "Could not update the book."
        });
     }
};


// replacebook - put
export const replaceBook = async (req: Request<{id: string}>, res: Response): Promise<void> => {
    const id = req.params.id;

    if (!mongoose.isObjectIdOrHexString(id)) {
        res.status(400).json({"message": "Invalid book ID."});
        return;
    }

    const { title, author, year } = req.body || {};
    if (typeof title !== "string" ||
        title.trim().length === 0 ||
        typeof author !== "string" ||
        author.trim().length === 0 ||
        typeof year !== "number" ||
        !Number.isInteger(year)
    ) {
        res.status(400).json({message: "A valid title, author, and year are required."});
        return;
    }

    try {
       const replacedBook = await Book.findByIdAndUpdate(
        id, 
        {
            title: title.trim(),
            author: author.trim(),
            year
       },
       {
        returnDocument: "after",
        "runValidators": true
       }
    );

    if (!replacedBook) {
        res.status(404).json({
            message: "Book not found."
        });
        return;
    }

    res.status(200).json(
        {message: "Book has been successfully replaced"}
    );

    } catch (error: unknown) {
        console.error("Could not replace the book:", error);
        res.status(500).json({
            message: "Could not replace the book."
        });
        
    };
};


// delete book
export const deleteBook = async (req: Request<{ id: string }>, res: Response): Promise<void> => {
    const id = req.params.id;
    if (!mongoose.isObjectIdOrHexString(id)) {
        res.status(400).json({
             "message": "Invalid book ID."
        });
        return;
    }

    try {
    const deletedBook = await Book.findByIdAndDelete(id);

    if (!deletedBook) {
        res.status(404).json({"message": "Book not found."});
        return;
    }

    res.status(200).json({  "message": "Book deleted successfully."})
    } 
    catch (error: unknown) {
        console.error("Could not delete the book.", error);

        res.status(500).json({
            "message": "Could not delete the book."
        });
        
    }
};



