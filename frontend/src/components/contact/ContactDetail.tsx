import { useContact } from '../../hooks/useContact';
import { ErrorState } from '../shared/ErrorMessage';
import ContactCard from './ContactCard';

interface ContactDetailProps {
    contactId: string;
}

// Main component
export const ContactDetail = ({ contactId }: ContactDetailProps) => {
    const { contact, loading, error, refetch } = useContact(contactId);

    if (loading) {
        // return <LoadingSpinner />;
        return <ContactCard contact={contact ?? undefined} isLoading />;
    }

    if (error) {
        return <ErrorState error={error} onRetry={refetch} />;
    }

    if (!contact) {
        return (
            <div style={{ textAlign: 'center', padding: '2rem' }}>
                <p>No contact selected</p>
            </div>
        );
    }

    return <ContactCard contact={contact} />;
};
