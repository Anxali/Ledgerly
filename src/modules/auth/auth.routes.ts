import { Router } from 'express';
import { validateRegister } from './auth.validation.js';

const router = Router();

router.post('/register', validateRegister);

export default router;