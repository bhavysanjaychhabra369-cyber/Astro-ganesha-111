import React from 'react';

const MeditationIcon: React.FC<{ className?: string }> = ({ className }) => (
    <svg xmlns="http://www.w3.org/2000/svg" className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 17l4 4 4-4m-8-5l4 4 4-4m-8-5l4 4 4-4" />
    </svg>
);

export default MeditationIcon;
