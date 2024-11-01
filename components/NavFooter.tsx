import React from 'react';

const NavFooter = () => {
    const options = ['Home', 'Deposit', 'Community', 'Support']
  return (
    <div className='w-full flex items-center justify-center bg-black border-t border-gray-700 border-opacity-70 p-6'>
        <div className='flex justify-center items-center text-gray-500 gap-3'>
            {options.map((option, index)=>(
                <p key={index} className='hover:cursor-pointer'>
                {option}
                </p>
            ))}
        </div>
    </div>
  )
}

export default NavFooter;