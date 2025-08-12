import React from "react";
import type { Contact } from "../../types";

interface ContactCardProps {
    contact?: Contact;
    isLoading?: boolean;
}

function ContactCard({ contact, isLoading = false }: ContactCardProps) {
    const skeletonStyle = {
        backgroundColor: '#e0e0e0',
        borderRadius: '4px',
        animation: 'pulse 1.5s ease-in-out infinite',
        display: 'inline-block',
    };

    return (
        <div style={{
            border: '1px solid #ddd',
            borderRadius: '8px',
            padding: '2rem',
            backgroundColor: '#f9f9f9'
        }}>
            <style>
                {`
                    @keyframes pulse {
                        0% { opacity: 1; }
                        50% { opacity: 0.5; }
                        100% { opacity: 1; }
                    }
                `}
            </style>

            <h2 style={{ marginBottom: '1rem', color: '#333' }}>Contact Details</h2>

            <div style={{ marginBottom: '0.5rem' }}>
                <strong>ID:</strong>
                {isLoading ? (
                    <div style={{
                        ...skeletonStyle,
                        width: '60px',
                        height: '16px',
                        marginLeft: '0.5rem'
                    }} />
                ) : (
                    <span> {contact?.id}</span>
                )}
            </div>

            <div style={{ marginBottom: '0.5rem' }}>
                <strong>Name:</strong>
                {isLoading ? (
                    <div style={{
                        ...skeletonStyle,
                        width: '120px',
                        height: '16px',
                        marginLeft: '0.5rem'
                    }} />
                ) : (
                    <span> {contact?.name}</span>
                )}
            </div>

            <div style={{ marginBottom: '0.5rem' }}>
                <strong>Email:</strong>
                {isLoading ? (
                    <div style={{
                        ...skeletonStyle,
                        width: '180px',
                        height: '16px',
                        marginLeft: '0.5rem'
                    }} />
                ) : (
                    <a href={`mailto:${contact?.email}`} style={{ marginLeft: '0.5rem', color: '#3498db' }}>
                        {contact?.email}
                    </a>
                )}
            </div>

            <div style={{ marginBottom: '0.5rem' }}>
                <strong>Phone:</strong>
                {isLoading ? (
                    <div style={{
                        ...skeletonStyle,
                        width: '140px',
                        height: '16px',
                        marginLeft: '0.5rem'
                    }} />
                ) : (
                    <a href={`tel:${contact?.phone}`} style={{ marginLeft: '0.5rem', color: '#3498db' }}>
                        {contact?.phone}
                    </a>
                )}
            </div>
        </div>
    );
}

export default React.memo(ContactCard);
