import React from 'react';

const SpellsIcon: React.FC<{ className?: string }> = ({ className }) => (
    <svg xmlns="http://www.w3.org/2000/svg" className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M12 6.25278V19.2528M8.74722 3.25278L12 6.25278L15.2528 3.25278" />
        <path strokeLinecap="round" strokeLinejoin="round" d="M14.25 15.75l-2.25 4.5-2.25-4.5" />
        <path strokeLinecap="round" strokeLinejoin="round" d="M12 20.25v-4.5" />
        <path strokeLinecap="round" strokeLinejoin="round" d="M9.75 15.75h4.5" />
    </svg>
);

export default SpellsIcon;
