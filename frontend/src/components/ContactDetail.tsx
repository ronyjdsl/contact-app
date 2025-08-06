import { useContact } from '../hooks/useContact';
import type { Contact } from '../types';

interface ContactDetailProps {
    contactId: string;
}

// Loading component
const LoadingSpinner = () => (
    <div style={{ textAlign: 'center', padding: '2rem' }}>
        <div style={{
            border: '4px solid #f3f3f3',
            borderTop: '4px solid #3498db',
            borderRadius: '50%',
            width: '40px',
            height: '40px',
            animation: 'spin 1s linear infinite',
            margin: '0 auto'
        }}></div>
        <p>Loading contact...</p>
    </div>
);

// Error component
interface ErrorStateProps {
    error: string;
    onRetry: () => void;
}

const ErrorState = ({ error, onRetry }: ErrorStateProps) => (
    <div style={{
        textAlign: 'center',
        padding: '2rem',
        border: '2px solid #e74c3c',
        borderRadius: '8px',
        backgroundColor: '#fdf2f2'
    }}>
        <h3 style={{ color: '#e74c3c', marginBottom: '1rem' }}>Error</h3>
        <p style={{ color: '#333', marginBottom: '1rem' }}>{error}</p>
        <button
            onClick={onRetry}
            style={{
                backgroundColor: '#3498db',
                color: 'white',
                border: 'none',
                padding: '0.5rem 1rem',
                borderRadius: '4px',
                cursor: 'pointer'
            }}
        >
            Try Again
        </button>
    </div>
);

// Contact display component
interface ContactCardProps {
    contact: Contact;
}

const ContactCard = ({ contact }: ContactCardProps) => (
    <div style={{
        border: '1px solid #ddd',
        borderRadius: '8px',
        padding: '2rem',
        backgroundColor: '#f9f9f9'
    }}>
        <h2 style={{ marginBottom: '1rem', color: '#333' }}>Contact Details</h2>

        <div style={{ marginBottom: '0.5rem' }}>
            <strong>ID:</strong> <span>{contact.id}</span>
        </div>

        <div style={{ marginBottom: '0.5rem' }}>
            <strong>Name:</strong> <span>{contact.name}</span>
        </div>

        <div style={{ marginBottom: '0.5rem' }}>
            <strong>Email:</strong>
            <a href={`mailto:${contact.email}`} style={{ marginLeft: '0.5rem', color: '#3498db' }}>
                {contact.email}
            </a>
        </div>

        <div style={{ marginBottom: '0.5rem' }}>
            <strong>Phone:</strong>
            <a href={`tel:${contact.phone}`} style={{ marginLeft: '0.5rem', color: '#3498db' }}>
                {contact.phone}
            </a>
        </div>
    </div>
);

// Main component
export const ContactDetail = ({ contactId }: ContactDetailProps) => {
    const { contact, loading, error, refetch } = useContact(contactId);

    if (loading) {
        return <LoadingSpinner />;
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
