import React from 'react';
import Image from 'next/image';

const Logo = () => {
  return (
    <div className="relative w-[180px] h-[60px] md:w-[240px] md:h-[80px]">
      <Image
        src="/amcom/LOGO_HORIZONTAL amcom.png"
        alt="AM Communication Logo"
        fill
        priority
        className="object-contain object-left"
      />
    </div>
  );
};

export default Logo;
