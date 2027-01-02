import type { constants } from 'buffer';
import type { RequestHandler } from 'express';
import { registerUserService } from '../auth/auth.services.js';
import { AppError } from '../../errors/app-error.js';

export const registerUser: RequestHandler = async (req, res) => {
   
    const { firstName, lastName, email, password } = req.body;
    const user = await registerUserService({
        firstName,
        lastName,
        email,
        password
    });

    res.status(201).json({
        message: 'User registered successfully',
        user
    });
    
}