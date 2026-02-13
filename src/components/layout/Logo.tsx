import React from 'react';
import Image from 'next/image';

const Logo = () => {
  return (
    <Image
      src="/image/am1.PNG"
      alt="AM Communication Logo"
      width={120}
      height={48}
      priority
      className="object-contain"
    />
  );
};

export default Logo;
