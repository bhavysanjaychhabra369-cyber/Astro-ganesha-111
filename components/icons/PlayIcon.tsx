import React from 'react';

const PlayIcon: React.FC<{ className?: string }> = ({ className }) => (
    <svg xmlns="http://www.w3.org/2000/svg" className={className} viewBox="0 0 24 24" fill="currentColor">
        <path d="M6 4l12 8-12 8V4z" />
    </svg>
);

export default PlayIcon;
