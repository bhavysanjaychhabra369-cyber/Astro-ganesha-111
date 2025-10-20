import React from 'react';

const PiscesIcon: React.FC<{ className?: string }> = ({ className }) => (
    <svg xmlns="http://www.w3.org/2000/svg" className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M4 9.5a5.5 5.5 0 0 1 11 0"/>
        <path d="M19 14.5a5.5 5.5 0 0 1-11 0"/>
        <path d="M12 12h0"/>
    </svg>
);

export default PiscesIcon;