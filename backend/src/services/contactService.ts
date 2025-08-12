import { Contact } from '../types';

// Mock data - In real app, this would come from database
const mockContacts: Contact[] = [
    {
        id: '1',
        name: 'Rony De Sousa',
        email: 'desousarony@gmail.com',
        phone: '+598 97 444 555'
    },
    {
        id: '2',
        name: 'Paige Chamberlin',
        email: 'paige.chamberlin@agilityio.com',
        phone: '+1 222 3344'
    },
    {
        id: '3',
        name: 'Ashley Wright',
        email: 'ashley.wright@agilityio.com',
        phone: '+1 999 88 77'
    }
];

export class ContactService {
    /**
     * Find a contact by ID
     */
    static async findById(id: string): Promise<Contact | undefined> {
        // Simulate async operation with 1-2 second delay
        const delay = Math.random() * 1000 + 1000;
        await new Promise(resolve => setTimeout(resolve, delay));
        
        return mockContacts.find(contact => contact.id === id);
    }

    /**
     * Get all contacts
     */
    static findAll(): Contact[] {
        return [...mockContacts];
    }

    /**
     * Validate contact ID
     */
    static isValidId(id: string): boolean {
        return Boolean(id && id.trim().length > 0);
    }
}
