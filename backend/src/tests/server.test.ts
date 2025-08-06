import request from 'supertest';
import app from '../server';

describe('Contact API', () => {
    describe('GET /contacts/:id', () => {
        it('should return contact when valid ID is provided', async () => {
            const response = await request(app)
                .get('/contacts/1')
                .expect(200);

            expect(response.body).toEqual({
                success: true,
                data: {
                    id: '1',
                    name: 'Rony De Sousa',
                    email: 'desousarony@gmail.com',
                    phone: '+598 97 444 555'
                }
            });
        });

        it('should return 404 when contact not found', async () => {
            const response = await request(app)
                .get('/contacts/999')
                .expect(404);

            expect(response.body).toEqual({
                success: false,
                error: 'Contact not found'
            });
        });

        it('should handle empty ID parameter', async () => {
            const response = await request(app)
                .get('/contacts/')
                .expect(404); // Express treats this as 404 for missing route

            expect(response.body).toEqual({
                success: false,
                error: 'Endpoint not found'
            });
        });
    });

    describe('GET /health', () => {
        it('should return health status', async () => {
            const response = await request(app)
                .get('/health')
                .expect(200);

            expect(response.body).toHaveProperty('status', 'OK');
            expect(response.body).toHaveProperty('timestamp');
        });
    });

    describe('404 handler', () => {
        it('should return 404 for unknown endpoints', async () => {
            const response = await request(app)
                .get('/unknown')
                .expect(404);

            expect(response.body).toEqual({
                success: false,
                error: 'Endpoint not found'
            });
        });
    });
});
