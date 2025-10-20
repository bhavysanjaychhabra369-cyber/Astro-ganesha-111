import React from 'react';

const GemstoneIcon: React.FC<{ className?: string }> = ({ className }) => (
    <svg xmlns="http://www.w3.org/2000/svg" className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M12 2L2 7l10 15L22 7l-10-5z" />
        <path strokeLinecap="round" strokeLinejoin="round" d="M2 7l10 4 10-4" />
        <path strokeLinecap="round" strokeLinejoin="round" d="M12 2v19" />
    </svg>
);

export default GemstoneIcon;
