import React from 'react';
import Image from 'next/image';

const Logo = () => {
  return (
    <Image
      src="/image/am1.PNG"
      alt="AM Communication Logo"
      width={150}
      height={60}
      priority
      className="object-contain"
    />
  );
};

export default Logo;
