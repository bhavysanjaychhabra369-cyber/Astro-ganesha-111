import React from 'react';

const SagittariusIcon: React.FC<{ className?: string }> = ({ className }) => (
    <svg xmlns="http://www.w3.org/2000/svg" className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="m5 19 14-14"/>
        <path d="M13 5h6v6"/>
        <path d="m5 5 8 8"/>
    </svg>
);

export default SagittariusIcon;