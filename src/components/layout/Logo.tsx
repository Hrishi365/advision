import React from 'react';
import Image from 'next/image';

const Logo = () => {
  return (
    <div className="relative w-[180px] h-[45px] md:w-[280px] md:h-[65px]">
      <Image
        src="/amcom/LOGO_HORIZONTAL1 amcom.png"
        alt="AM Communication Logo"
        fill
        priority
        className="object-contain object-left"
      />
    </div>
  );
};

export default Logo;
