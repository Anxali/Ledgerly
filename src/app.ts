import express from 'express';
import authRoutes from './modules/auth/auth.routes.js';
import { errorHandler } from './middleware/error-handler.js';

const app = express();

app.use(express.json());
app.use('/api/v1/auth', authRoutes);
app.use(errorHandler);

app.get('/health', (req, res) => {
    res.status(200).json(
        {
            "status": "ok",
            "service": "ledgerly"
        }
    )
});

export default app;