import React from 'react';

const EvilEyeIcon: React.FC<{ className?: string }> = ({ className }) => (
    <svg xmlns="http://www.w3.org/2000/svg" className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
        <circle cx="12" cy="12" r="10" />
        <circle cx="12" cy="12" r="6" stroke="white" strokeWidth="1" fill="#4299e1" />
        <circle cx="12" cy="12" r="2" fill="black" />
    </svg>
);

export default EvilEyeIcon;
