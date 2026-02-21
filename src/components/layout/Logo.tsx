import React from 'react';
import Image from 'next/image';

const Logo = () => {
  return (
    <div className="relative w-[220px] h-[80px] md:w-[350px] md:h-[120px]">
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
