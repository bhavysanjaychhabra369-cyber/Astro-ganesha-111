import React from 'react';

const IncludedIcon: React.FC<{ className?: string }> = ({ className }) => (
    <svg xmlns="http://www.w3.org/2000/svg" className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M20 7l-8.5 8.5L7 11" />
        <path strokeLinecap="round" strokeLinejoin="round" d="M20 12v4a4 4 0 01-4 4H8a4 4 0 01-4-4V8a4 4 0 014-4h4" />
    </svg>
);

export default IncludedIcon;