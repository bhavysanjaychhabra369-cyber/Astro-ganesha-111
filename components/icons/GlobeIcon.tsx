import React from 'react';

const GlobeIcon: React.FC<{ className?: string }> = ({ className }) => (
    <svg xmlns="http://www.w3.org/2000/svg" className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
      <path strokeLinecap="round" strokeLinejoin="round" d="M3.055 11H5a2 2 0 012 2v1a2 2 0 002 2h8a2 2 0 002-2v-1a2 2 0 012-2h1.945M7.707 4.293l.53-.53a1 1 0 011.414 0l.53.53m0 0l.53.53a1 1 0 010 1.414l-1.59 1.59a1 1 0 01-1.414 0l-1.59-1.59a1 1 0 010-1.414l.53-.53z" />
      <path strokeLinecap="round" strokeLinejoin="round" d="M12 6.5a5.5 5.5 0 110 11 5.5 5.5 0 010-11z" />
      <path strokeLinecap="round" strokeLinejoin="round" d="M12 21.5a9.5 9.5 0 100-19 9.5 9.5 0 000 19z" />
    </svg>
);

export default GlobeIcon;
