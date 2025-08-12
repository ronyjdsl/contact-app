interface LoadingSpinnerProps {
    loadingMessage?: string;
}

export const LoadingSpinner = ({ loadingMessage = 'Loading... Please wait' }: LoadingSpinnerProps) => (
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
        <p>{loadingMessage}</p>
    </div>
);
