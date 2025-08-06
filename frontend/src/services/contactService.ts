import type { Contact, ApiResponse } from '../types';

// Assumption: Backend runs on port 3001 in development
const API_BASE_URL = import.meta.env.VITE_API_URL || 'http://localhost:3001/api';

export class ContactService {
    static async getContact(id: string): Promise<Contact> {
        if (!id) {
            throw new Error('Contact ID is required');
        }

        try {
            const response = await fetch(`${API_BASE_URL}/contacts/${id}`);

            if (!response.ok) {
                // Handle HTTP errors
                if (response.status === 404) {
                    throw new Error('Contact not found');
                }
                throw new Error(`HTTP error! status: ${response.status}`);
            }

            const apiResponse: ApiResponse<Contact> = await response.json();

            if (!apiResponse.success || !apiResponse.data) {
                throw new Error(apiResponse.error || 'Failed to fetch contact');
            }

            return apiResponse.data;
        } catch (error) {
            // Handle network errors and re-throw with user-friendly message
            if (error instanceof TypeError) {
                throw new Error('Unable to connect to server. Please check your internet connection.');
            }
            throw error;
        }
    }
}
