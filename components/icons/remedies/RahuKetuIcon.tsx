import React from 'react';

const RahuKetuIcon: React.FC<{ className?: string }> = ({ className }) => (
    <svg xmlns="http://www.w3.org/2000/svg" className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M12 2a10 10 0 100 20" />
        <path strokeLinecap="round" strokeLinejoin="round" d="M12 22a10 10 0 100-20" />
        <path strokeLinecap="round" strokeLinejoin="round" d="M22 12H2" />
    </svg>
);

export default RahuKetuIcon;
