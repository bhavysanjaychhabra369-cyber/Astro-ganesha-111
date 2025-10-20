import React from 'react';

const HeartFilledIcon: React.FC<{ className?: string }> = ({ className }) => (
    <svg xmlns="http://www.w3.org/2000/svg" className={className} viewBox="0 0 24 24" fill="currentColor">
        <path fillRule="evenodd" d="M3.172 5.172a4.5 4.5 0 016.364 0L12 7.636l2.464-2.464a4.5 4.5 0 116.364 6.364L12 20.364l-8.828-8.828a4.5 4.5 0 010-6.364z" clipRule="evenodd" />
    </svg>
);

export default HeartFilledIcon;