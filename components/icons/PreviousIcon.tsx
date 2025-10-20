import React from 'react';

const PreviousIcon: React.FC<{ className?: string }> = ({ className }) => (
    <svg xmlns="http://www.w3.org/2000/svg" className={className} viewBox="0 0 24 24" fill="currentColor">
        <path d="M6 6h2v12H6V6zm12 12V6l-8.5 6 8.5 6z" />
    </svg>
);

export default PreviousIcon;
