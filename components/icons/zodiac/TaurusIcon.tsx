import React from 'react';

const TaurusIcon: React.FC<{ className?: string }> = ({ className }) => (
    <svg xmlns="http://www.w3.org/2000/svg" className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M12 12m-6 0a6 6 0 1 0 12 0a6 6 0 1 0-12 0"/>
        <path d="M15 9a9 9 0 0 1-6 0"/>
    </svg>
);

export default TaurusIcon;