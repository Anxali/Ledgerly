import bcrypt from 'bcryptjs';
import pool from '../../config/database.js';
import { AppError } from '../../errors/app-error.js';
import { generateToken } from './jwt.js';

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

interface LoginUserData {
    email: string;
    password: string;
}

export const loginUserService = async (data: LoginUserData) => {
    const result = await pool.query(
        'Select id, email, password_hash, first_name, last_name from users where email = $1',
        [data.email]
    )

    if(result.rowCount === 0){
        throw new AppError('Invalid email or password', 401);
    }

    const user = result.rows[0];

    const isPasswordValid = await bcrypt.compare(data.password, user.password_hash);

    if(!isPasswordValid){
        throw new AppError('Invalid email or password', 401);
    }

    const token = await generateToken(user.id);

    return {
        user: {
            id: user.id,
            email: user.email,
            firstName: user.first_name,
            lastName: user.last_name
        },
        token
    }
}
