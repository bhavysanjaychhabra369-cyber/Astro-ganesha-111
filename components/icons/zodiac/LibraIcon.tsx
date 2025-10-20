import React from 'react';

const LibraIcon: React.FC<{ className?: string }> = ({ className }) => (
    <svg xmlns="http://www.w3.org/2000/svg" className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M4 12h16"/>
        <path d="M4 16h16"/>
        <path d="M8 12V8a4 4 0 0 1 8 0v4"/>
        <path d="M4 8h16"/>
    </svg>
);

export default LibraIcon;