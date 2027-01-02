import type { ErrorRequestHandler } from 'express';
import { AppError } from '../errors/app-error.js';

export const errorHandler: ErrorRequestHandler = (err, req, res, next) => {
    if(err instanceof AppError) {
        res.status(err.statusCode).json({
            message: err.message
        });
        return;
    }

    res.status(500).json({
        message: 'Internal server error'
    });
}