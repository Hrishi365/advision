import React from 'react';
import Image from 'next/image';

const Logo = () => {
  return (
    <Image
      src="/logo.png"
      alt="AM Communication Logo"
      width={150}
      height={70}
      priority
    />
  );
};

export default Logo;
