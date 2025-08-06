import { Router, Request, Response } from 'express';
import contactRoutes from './contactRoutes';
import { ApiResponse } from '../types';

const router = Router();

// Health check endpoint
router.get('/health', (req: Request, res: Response) => {
    res.json({ status: 'OK', timestamp: new Date().toISOString() });
});

// Contact routes
router.use('/contacts', contactRoutes);

// 404 handler for API routes
router.use((req: Request, res: Response) => {
    const response: ApiResponse<null> = {
        success: false,
        error: 'Endpoint not found'
    };
    res.status(404).json(response);
});

export default router;
