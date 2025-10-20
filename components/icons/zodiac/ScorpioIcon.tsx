import React from 'react';

const ScorpioIcon: React.FC<{ className?: string }> = ({ className }) => (
    <svg xmlns="http://www.w3.org/2000/svg" className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M4 3v12a4 4 0 0 0 4 4h1a4 4 0 0 0 4-4V3"/>
        <path d="M13 3v12a4 4 0 0 0 4 4h4"/>
        <path d="m21 21-3-3"/>
    </svg>
);

export default ScorpioIcon;