import React from 'react';

const Logo = () => {
  return (
    <div className="flex flex-col items-center -space-y-1">
        <svg
            width="40"
            height="26"
            viewBox="0 0 52 34"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
        >
            <title>AM Communication Logo</title>
            <path d="M0 34L19 0H27L8 34H0Z" fill="#0A4275" />
            <path d="M17 34L36 0H44L25 34H17Z" fill="#1E8449" />
        </svg>
        <span className="text-[8px] font-bold tracking-widest text-foreground">
            COMMUNICATION
        </span>
    </div>
  );
};

export default Logo;
