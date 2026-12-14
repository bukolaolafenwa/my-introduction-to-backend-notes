import { Request, Response } from "express";
import { Book } from "../models/Book.js";


export const getBooks = async (req: Request, res: Response): Promise<void> => {
    try {
    const books = await Book.find();
    res.status(200).json(books);
    } catch (error: unknown) {
        console.error("Could not retrieve books:", error);
        res.status(500).json({"message": "Could not retrieve books."});
    }
};



