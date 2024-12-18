import Image from 'next/image';
import React from 'react';
import CustomConnectButton from './CustomConnectButton';

const NavBar = () => {
  const options = [
    { name: 'Home', href: '/' },
    { name: 'Deposit', href: '/deposit' },
    { name: 'Pools', href: '/pools' },
    { name: 'Support', href: '/support' },
  ];

  return (
    <div className="w-full flex items-center justify-between bg-black border-b border-gray-700 border-opacity-70 p-3">
      <div className="flex justify-center items-center text-gray-500 gap-8 ml-4 text-[12px]">
        <Image src="/OPTIVAULTText.svg" alt="Logo" width={125} height={135} className='mr-2 md:mr-0'/>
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
      <CustomConnectButton/>
    </div>
  );
};

export default NavBar;
