import React from 'react';

const NavFooter = () => {
  const options = [
    { name: 'Home', href: '/' },
    { name: 'Deposit', href: '/deposit' },
    { name: 'Pools', href: '/pools' },
    { name: 'Support', href: '/support' },
  ];
  return (
    <div className='w-full flex items-center justify-center bg-black border-t border-gray-700 border-opacity-70 p-6'>
        <div className='flex justify-center items-center text-gray-500 gap-3 text-[14px]'>
        {options.map((option, index) => (
          <a 
            key={index} 
            href={option.href} 
            className="hover:cursor-pointer"
          >
            {option.name}
          </a>
        ))}
        </div>
    </div>
  )
}

export default NavFooter;