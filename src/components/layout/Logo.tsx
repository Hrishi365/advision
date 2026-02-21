import React from 'react';
import Image from 'next/image';

const Logo = () => {
  return (
    <div className="relative w-[120px] h-[48px] md:w-[160px] md:h-[64px]">
      <Image
        src="/amcom/LOGO_final.png"
        alt="AM Communication Logo"
        fill
        priority
        className="object-contain"
      />
    </div>
  );
};

export default Logo;
