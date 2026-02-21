import React from 'react';
import Image from 'next/image';

const Logo = () => {
  return (
    <div className="relative w-[260px] h-[60px] md:w-[480px] md:h-[85px]">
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
