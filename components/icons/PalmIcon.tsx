
import React from 'react';

const PalmIcon: React.FC<{ className?: string }> = ({ className }) => (
    <svg xmlns="http://www.w3.org/2000/svg" className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M12.75 19.5v-.75a7.5 7.5 0 00-7.5-7.5H5.25a7.5 7.5 0 00-7.5 7.5v.75" />
        <path strokeLinecap="round" strokeLinejoin="round" d="M12.75 19.5a.75.75 0 01-1.5 0v-6.75a.75.75 0 011.5 0v6.75z" />
        <path strokeLinecap="round" strokeLinejoin="round" d="M15.75 19.5a.75.75 0 01-1.5 0v-5.25a.75.75 0 011.5 0v5.25z" />
        <path strokeLinecap="round" strokeLinejoin="round" d="M18.75 19.5a.75.75 0 01-1.5 0v-3.75a.75.75 0 011.5 0v3.75z" />
        <path strokeLinecap="round" strokeLinejoin="round" d="M21.75 19.5a.75.75 0 01-1.5 0v-2.25a.75.75 0 011.5 0v2.25z" />
        <path strokeLinecap="round" strokeLinejoin="round" d="M10.22 13.25c-.322.25-.66.472-1.012.658-.597.31-1.22.463-1.858.463-1.38 0-2.657-.57-3.6-1.5-1.042-1.042-1.65-2.52-1.65-4.05 0-2.28 1.87-4.15 4.15-4.15 1.53 0 2.9.83 3.6 2.15" />
    </svg>
);

export default PalmIcon;
