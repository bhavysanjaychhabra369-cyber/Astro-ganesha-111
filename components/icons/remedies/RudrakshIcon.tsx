import React from 'react';

const RudrakshIcon: React.FC<{ className?: string }> = ({ className }) => (
    <svg xmlns="http://www.w3.org/2000/svg" className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
        <circle cx="12" cy="12" r="8" />
        <path strokeLinecap="round" strokeLinejoin="round" d="M12 4v16M4 12h16" />
        <path strokeLinecap="round" strokeLinejoin="round" d="M12 4a8 8 0 010 16" />
        <path strokeLinecap="round" strokeLinejoin="round" d="M12 4a8 8 0 000 16" />
    </svg>
);

export default RudrakshIcon;
