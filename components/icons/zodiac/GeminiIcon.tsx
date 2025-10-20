import React from 'react';

const GeminiIcon: React.FC<{ className?: string }> = ({ className }) => (
    <svg xmlns="http://www.w3.org/2000/svg" className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M6 3v18"/>
        <path d="M18 3v18"/>
        <path d="M4 6h16"/>
        <path d="M4 18h16"/>
    </svg>
);

export default GeminiIcon;