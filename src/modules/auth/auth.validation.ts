import * as z from 'zod';
import type { RequestHandler } from 'express';

export const registerSchema = z.object({
    firstName: z.string().trim().min(2, 'First name must be at least 2 characters long'),
    lastName: z.string().trim().min(2, 'Last name must be at least 2 characters long'),
    email: z.email('Invalid email address'),
    password: z.string().min(8, 'Password must be at least 8 characters long')
});

export const validateRegister: RequestHandler = (req, res, next) => {
    const result = registerSchema.safeParse(req.body);

    if(!result.success) {
        return res.status(400).json({
            message: 'Validation failed',
            errors: result.error.issues
        });
    }

    req.body = result.data;
    next();
}

export const loginSchema = z.object({
    email: z.email(),
    password: z.string().min(1, 'Password is required')
})

export const validateLogin: RequestHandler = (req, res, next) => {
    const result = loginSchema.safeParse(req.body);

    if(!result.success){
        return res.status(400).json({
            message: 'Validation failed',
            errors: result.error.issues
        });
    }

    req.body = result.data;
    next();
}