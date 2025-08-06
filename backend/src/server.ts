import express from 'express';
import cors from 'cors';
import routes from './routes';
import { ApiResponse } from './types';

const app = express();
const PORT = process.env.PORT || 3001;

// Middleware
app.use(cors());
app.use(express.json());

// API Routes
app.use('/api', routes);

// Global error handling middleware
app.use((err: Error, req: express.Request, res: express.Response, next: express.NextFunction) => {
    console.error('Error:', err.stack);

    const response: ApiResponse<null> = {
        success: false,
        error: process.env.NODE_ENV === 'production' ? 'Internal server error' : err.message
    };

    res.status(500).json(response);
});

// Start server
app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
    console.log(`Health check: http://localhost:${PORT}/api/health`);
});

export default app;
