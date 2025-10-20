import React from 'react';

const AquariusIcon: React.FC<{ className?: string }> = ({ className }) => (
    <svg xmlns="http://www.w3.org/2000/svg" className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="m3 12 2-2 2 2 2-2 2 2 2-2 2 2 2-2 2 2"/>
        <path d="m3 17 2-2 2 2 2-2 2 2 2-2 2 2 2-2 2 2"/>
    </svg>
);

export default AquariusIcon;