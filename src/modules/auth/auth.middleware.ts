import type { RequestHandler } from 'express';
import { jwtVerify } from 'jose';
import { secret } from './jwt.js';
import { AppError } from '../../errors/app-error.js';

export const authenticateUser: RequestHandler = async (req,res,next) => {
    const authHeader = req.headers.authorization;

    if(!authHeader?.startsWith('Bearer ')) {
        res.status(401).json({
        message: 'Authentication required'
        });
        return;
    }

    const token = authHeader.split(' ')[1];
    if (!token) {
        res.status(401).json({
            message: 'Authentication required'
        });
        return;
    }
    
    try{
        const { payload } = await jwtVerify(token, secret);
        if(!payload?.sub){
            throw new AppError('Invalid token', 401);
        }
        req.user = {
            id: payload.sub
        };
        next();

    }catch{
        throw new AppError('Invalid or expired token', 401);
    }

}