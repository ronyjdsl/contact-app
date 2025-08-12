interface ErrorStateProps {
    error: string;
    onRetry: () => void;
}

export const ErrorState = ({ error, onRetry }: ErrorStateProps) => (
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
