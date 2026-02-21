import React from 'react';
import Image from 'next/image';

const Logo = () => {
  return (
    <Image
      src="/amcom/LOGO_final.png"
      alt="AM Communication Logo"
      width={160}
      height={64}
      priority
      className="object-contain"
    />
  );
};

export default Logo;
