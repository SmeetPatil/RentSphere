import React from 'react';

const VerifiedBadge = ({ size = 20 }) => {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      style={{
        marginLeft: '0.35rem',
        verticalAlign: 'middle',
        display: 'inline-block'
      }}
      title="Verified User"
    >
      <rect x="2" y="2" width="20" height="20" fill="var(--color-green)" stroke="var(--border-color)" strokeWidth="2" />
      <path
        d="M8 12l3 3 5-6"
        stroke="var(--border-color)"
        strokeWidth="3"
        strokeLinecap="square"
        strokeLinejoin="miter"
      />
    </svg>
  );
};

export default VerifiedBadge;
