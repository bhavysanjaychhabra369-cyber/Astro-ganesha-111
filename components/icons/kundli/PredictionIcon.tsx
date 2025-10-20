
import React from 'react';

const PredictionIcon: React.FC<{ className?: string }> = ({ className }) => (
    <svg xmlns="http://www.w3.org/2000/svg" className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M13 7l5 5m0 0l-5 5m5-5H6" />
        <path strokeLinecap="round" strokeLinejoin="round" d="M3 12h3" />
    </svg>
);

export default PredictionIcon;
