import bcrypt from 'bcryptjs';
import pool from '../../config/database.js';
import { AppError } from '../../errors/app-error.js';

interface RegisterUserData {
    firstName: string;
    lastName: string;
    email: string; 
    password: string;
}

export const registerUserService = async (data: RegisterUserData) => {
    const existingUser = await pool.query(
        'SELECT id FROM users WHERE email = $1',
        [data.email]
    );

    if (existingUser.rowCount && existingUser.rowCount > 0) {
        throw new AppError('Email already registered', 409);
    }

    const hashedPassword = await bcrypt.hash(data.password, 12);

    const result = await pool.query(
        'INSERT INTO users (first_name, last_name, email, password_hash) VALUES ($1, $2, $3, $4) RETURNING id, first_name, last_name, email',
        [data.firstName, data.lastName, data.email, hashedPassword]
    );

    return result.rows[0];
}