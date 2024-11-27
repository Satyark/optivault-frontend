import Image from 'next/image';
import React from 'react';
import { ConnectButton } from '@rainbow-me/rainbowkit';

const NavBar = () => {
  const options = [
    { name: 'Home', href: '/' },
    { name: 'Deposit', href: '/deposit' },
    { name: 'Pools', href: '/pools' },
    { name: 'Support', href: '/support' },
  ];

  return (
    <div className="w-full flex items-center justify-between bg-black border-b border-gray-700 border-opacity-70 p-3">
      <div className="flex justify-center items-center text-gray-500 gap-5 text-[12px]">
        <Image src="/optivault.svg" alt="Logo" width={40} height={40} />
        {options.map((option, index) => (
          <a 
            key={index} 
            href={option.href} 
            className="hidden md:block hover:cursor-pointer"
          >
            {option.name}
          </a>
        ))}
      </div>
      <ConnectButton />
    </div>
  );
};

export default NavBar;
