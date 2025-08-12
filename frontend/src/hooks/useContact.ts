import { useState, useEffect, useCallback } from 'react';
import type { ContactState } from '../types';
import { ContactService } from '../services/contactService';

export const useContact = (contactId: string | undefined): ContactState & { refetch: () => void } => {
    const [state, setState] = useState<ContactState>({
        contact: null,
        loading: false,
        error: null,
    });

    const fetchContact = useCallback(async (id: string) => {
        setState(prev => ({ ...prev, loading: true, error: null }));

        try {
            const contact = await ContactService.getContact(id);
            setState({
                contact,
                loading: false,
                error: null,
            });
        } catch (error) {
            setState({
                contact: null,
                loading: false,
                error: error instanceof Error ? error.message : 'An unknown error occurred',
            });
        }
    }, []);

    useEffect(() => {
        if (contactId) {
            fetchContact(contactId);
        } else {
            // Reset state when no contactId is provided
            setState({
                contact: null,
                loading: false,
                error: null,
            });
        }
    }, [contactId]);

    const refetch = useCallback(() => {
        if (contactId) {
            fetchContact(contactId);
        }
    }, [contactId, fetchContact]);

    return {
        ...state,
        refetch,
    };
};
