import React from 'react';

const AriesIcon: React.FC<{ className?: string }> = ({ className }) => (
    <svg xmlns="http://www.w3.org/2000/svg" className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M12 5a5 5 0 0 0-5 5v0a5 5 0 0 0 5 5v0a5 5 0 0 0 5-5v0a5 5 0 0 0-5-5Z"/>
        <path d="M12 15v6"/>
        <path d="M15 12a3 3 0 1 1-6 0c0-1.65.5-3 3-5s3 3.35 3 5Z"/>
    </svg>
);

export default AriesIcon;