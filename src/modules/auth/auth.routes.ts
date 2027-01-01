import { Router } from 'express';
import { validateRegister } from './auth.validation.js';
import { registerUser } from './auth.controller.js';

const router = Router();

router.post('/register', validateRegister, registerUser);

export default router;