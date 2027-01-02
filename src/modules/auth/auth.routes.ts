import { Router } from 'express';
import { validateRegister } from './auth.validation.js';
import { registerUser } from './auth.controller.js';
import { validateLogin } from './auth.validation.js';
import { loginUser } from './auth.controller.js';
import { authenticateUser } from './auth.middleware.js';

const router = Router();

router.post('/register', validateRegister, registerUser);
router.post('/login', validateLogin, loginUser);
router.get('/me', authenticateUser, (req, res) => {
    res.json({
        userId: req.user?.id
    });
});

export default router;