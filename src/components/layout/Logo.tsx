import React from 'react';
import Image from 'next/image';

const Logo = () => {
  return (
    <Image
      src="/image/am1.PNG"
      alt="AM Communication Logo"
      width={150}
      height={70}
      priority
    />
  );
};

export default Logo;
