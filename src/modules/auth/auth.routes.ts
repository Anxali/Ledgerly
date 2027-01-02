import { Router } from 'express';
import { validateRegister } from './auth.validation.js';
import { registerUser } from './auth.controller.js';
import { validateLogin } from './auth.validation.js';
import { loginUser } from './auth.controller.js';

const router = Router();

router.post('/register', validateRegister, registerUser);
router.post('/login', validateLogin, loginUser);

export default router;