import type {
    ErrorRequestHandler
} from "express";

import mongoose from "mongoose";

import CustomError from "../utils/CustomError.js";

export const globalErrorHandler:
    ErrorRequestHandler = (
        error,
        req,
        res,
        next
    ) => {

    if (res.headersSent) {
        return next(error);
    }

    if (error instanceof CustomError) {

        res.status(error.statusCode).json({
            message: error.message
        });

        return;
    }

    if (error?.code === 11000) {

        res.status(409).json({
            message: "Email already exists"
        });

        return;
    }

    if (
        error instanceof mongoose.Error.ValidationError
        || error?.status === 400
    ) {

        res.status(400).json({
            message: "Invalid request"
        });

        return;
    }

    res.status(500).json({
        message: "Internal server error"
    });
};