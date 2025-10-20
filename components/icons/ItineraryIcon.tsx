import React from 'react';

const ItineraryIcon: React.FC<{ className?: string }> = ({ className }) => (
    <svg xmlns="http://www.w3.org/2000/svg" className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M12 6.25278V19.2528M8.74722 3.25278L12 6.25278L15.2528 3.25278" />
        <path strokeLinecap="round" strokeLinejoin="round" d="M8.74722 19.2528H15.2528" />
        <path strokeLinecap="round" strokeLinejoin="round" d="M12 6.25278L17 4.25278V13.2528L12 15.2528" />
        <path strokeLinecap="round" strokeLinejoin="round" d="M12 6.25278L7 4.25278V13.2528L12 15.2528" />
    </svg>
);

export default ItineraryIcon;
