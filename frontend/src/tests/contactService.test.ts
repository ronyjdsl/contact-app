import { vi } from 'vitest';
import { ContactService } from '../services/contactService';

// Mock fetch globally
global.fetch = vi.fn();
import type { Mock } from 'vitest';

const mockFetch = global.fetch as Mock;

const mockContact = {
    id: '1',
    name: 'Rony De Sousa',
    email: 'desousarony@gmail.com',
    phone: '+598 97 444 555'
};

const mockApiResponse = {
    success: true,
    data: mockContact
};

describe('ContactService', () => {
    beforeEach(() => {
        vi.clearAllMocks();
    });

    describe('getContact', () => {
        it('should fetch contact successfully', async () => {
            mockFetch.mockResolvedValue({
                ok: true,
                status: 200,
                json: async () => mockApiResponse,
            } as Response);

            const result = await ContactService.getContact('1');

            expect(result).toEqual(mockContact);
            expect(mockFetch).toHaveBeenCalledWith('http://localhost:3001/contacts/1');
        });

        it('should throw error when contact ID is empty', async () => {
            await expect(ContactService.getContact('')).rejects.toThrow('Contact ID is required');
            expect(mockFetch).not.toHaveBeenCalled();
        });

        it('should throw error when response is 404', async () => {
            mockFetch.mockResolvedValue({
                ok: false,
                status: 404,
            } as Response);

            await expect(ContactService.getContact('999')).rejects.toThrow('Contact not found');
        });

        it('should throw error when response is not ok', async () => {
            mockFetch.mockResolvedValue({
                ok: false,
                status: 500,
            } as Response);

            await expect(ContactService.getContact('1')).rejects.toThrow('HTTP error! status: 500');
        });

        it('should throw error when API response indicates failure', async () => {
            mockFetch.mockResolvedValue({
                ok: true,
                status: 200,
                json: async () => ({ success: false, error: 'Database error' }),
            } as Response);

            await expect(ContactService.getContact('1')).rejects.toThrow('Database error');
        });

        it('should handle network errors', async () => {
            mockFetch.mockRejectedValue(new TypeError('Network error'));

            await expect(ContactService.getContact('1')).rejects.toThrow(
                'Unable to connect to server. Please check your internet connection.'
            );
        });

        it('should throw error when API response has no data', async () => {
            mockFetch.mockResolvedValue({
                ok: true,
                status: 200,
                json: async () => ({ success: true, data: null }),
            } as Response);

            await expect(ContactService.getContact('1')).rejects.toThrow('Failed to fetch contact');
        });
    });
});
