import { SignJWT } from 'jose';

export const secret = new TextEncoder().encode(process.env.JWT_SECRET);

export const generateToken = async (userId: string) => {
    return new SignJWT({ })
        .setProtectedHeader({ alg: 'HS256' })
        .setSubject(userId)
        .setIssuedAt()
        .setExpirationTime('1h')
        .sign(secret);
};