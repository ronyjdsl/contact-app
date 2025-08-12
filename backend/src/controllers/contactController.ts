import { Request, Response } from 'express';
import { ContactService } from '../services/contactService';
import { ApiResponse, Contact } from '../types';

export class ContactController {
    /**
     * Get contact by ID
     */
    static getContactById = async (req: Request, res: Response): Promise<void> => {
        const { id } = req.params;

        // Validate ID
        if (!ContactService.isValidId(id)) {
            const response: ApiResponse<null> = {
                success: false,
                error: 'Contact ID is required'
            };
            res.status(400).json(response);
            return;
        }

        // Find contact
        const contact = await ContactService.findById(id);
        if (!contact) {
            const response: ApiResponse<null> = {
                success: false,
                error: 'Contact not found'
            };
            res.status(404).json(response);
            return;
        }

        // Success response
        const response: ApiResponse<Contact> = {
            success: true,
            data: contact
        };

        res.json(response);
    };

    /**
     * Get all contacts
     */
    static getAllContacts = (req: Request, res: Response): void => {
        const contacts = ContactService.findAll();

        const response: ApiResponse<Contact[]> = {
            success: true,
            data: contacts
        };

        res.json(response);
    };
}
