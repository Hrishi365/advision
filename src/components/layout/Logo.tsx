import React from 'react';
import Image from 'next/image';

const Logo = () => {
  return (
    <div className="relative w-[180px] h-[60px] md:w-[220px] md:h-[75px]">
      <Image
        src="/amcom/LOGO_final.png"
        alt="AM Communication Logo"
        fill
        priority
        className="object-contain object-left"
      />
    </div>
  );
};

export default Logo;
