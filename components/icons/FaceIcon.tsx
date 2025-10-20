
import React from 'react';

const FaceIcon: React.FC<{ className?: string }> = ({ className }) => (
    <svg xmlns="http://www.w3.org/2000/svg" className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M12 2a9 9 0 00-9 9c0 4.968 4.032 9 9 9s9-4.032 9-9c0-4.968-4.032-9-9-9z" />
        <path strokeLinecap="round" strokeLinejoin="round" d="M15 9a.001.001 0 01-.002 0h.002zM9 9a.001.001 0 01-.002 0h.002z" />
        <path strokeLinecap="round" strokeLinejoin="round" d="M12 16c-2 0-3-1-3-1s1-1 3-1 3 1 3 1-1 1-3 1z" />
    </svg>
);

export default FaceIcon;
