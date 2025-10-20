import React from 'react';

const KundliIcon: React.FC<{ className?: string }> = ({ className }) => (
    <svg xmlns="http://www.w3.org/2000/svg" className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
        {/* Outer diamond */}
        <path strokeLinecap="round" strokeLinejoin="round" d="M12 2L22 12L12 22L2 12L12 2Z" />
        {/* Lines from vertices to center */}
        <path strokeLinecap="round" strokeLinejoin="round" d="M12 2L12 12" />
        <path strokeLinecap="round" strokeLinejoin="round" d="M22 12L12 12" />
        <path strokeLinecap="round" strokeLinejoin="round" d="M12 22L12 12" />
        <path strokeLinecap="round" strokeLinejoin="round" d="M2 12L12 12" />
        {/* Inner square connecting midpoints */}
        <path strokeLinecap="round" strokeLinejoin="round" d="M17 7L17 17L7 17L7 7L17 7Z" />
    </svg>
);

export default KundliIcon;