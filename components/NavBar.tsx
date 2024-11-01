import Image from 'next/image';
import React from 'react';
import { ConnectButton } from '@rainbow-me/rainbowkit';

const NavBar = () => {
  const options = ['Home', 'Deposit', 'Community', 'Support']
  return (
    <div className='w-full flex items-center justify-between bg-black md:bg-transparent border-b border-gray-700 border-opacity-70 p-3'>
        <div className='flex justify-center items-center text-gray-500 gap-3'>
            <Image src='/MahaDAO.svg' alt='/' width={32} height={32} className=''/>
            {options.map((option, index)=>(
              <p key={index} className='hidden md:block hover:cursor-pointer'>
                {option}
                </p>
            ))}
        </div>
        <ConnectButton/>
    </div>
  )
}

export default NavBar;