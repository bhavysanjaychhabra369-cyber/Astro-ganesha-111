import React from 'react';

const CancerIcon: React.FC<{ className?: string }> = ({ className }) => (
    <svg xmlns="http://www.w3.org/2000/svg" className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M12 12a4 4 0 1 0-8 0 4 4 0 1 0 8 0Z"/>
        <path d="M12 12a4 4 0 1 0 8 0 4 4 0 1 0-8 0Z"/>
        <path d="M4.2 4.2 12 12l7.8 7.8"/>
    </svg>
);

export default CancerIcon;