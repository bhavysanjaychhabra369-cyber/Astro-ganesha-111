import React from 'react';

const FamilyIcon: React.FC<{ className?: string }> = ({ className }) => (
    <svg xmlns="http://www.w3.org/2000/svg" className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3l1-4h4l1 4h3a1 1 0 001-1V10M9 21a1 1 0 00-1-1H4a1 1 0 00-1 1v1h6v-1zm10 0a1 1 0 00-1-1h-4a1 1 0 00-1 1v1h6v-1z" />
    </svg>
);

export default FamilyIcon;
