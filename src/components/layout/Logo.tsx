import React from 'react';
import Image from 'next/image';

const Logo = () => {
  return (
    <div className="relative w-[180px] h-[60px] md:w-[260px] md:h-[86px]">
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
