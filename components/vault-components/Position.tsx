import React from 'react'

const Position = () => {
    const stats = [
        {name: 'Balance', value:'0.0 sUSDeBULL'},
        {name: 'DRV Points', value:'0.00 Points'},
        {name: 'Ethena Sats', value:'0 Sats'} ];

  return (
    <div className='flex w-full md:px-[70px] flex-col'> 
    <div className='px-2 md:px-[30px] md:border-x md:border-b border-gray-700 border-opacity-70 mx-4 md:mx-10'>
    <span className='flex flex-col my-5 md:mt-10'>  
    <h3 className='text-[19px] md:text-[22px] font-semibold'>Your Position</h3>
    <span className='flex flex-col md:flex-row md:gap-[150px] mt-2 md:my-8'>
    {stats.map((stat, index)=>(
               <div key={index} className="py-2">
               <p className="text-gray-500 text-[10px] md:text-[12px]">{stat.name}</p>
               <p className="text-[12px] md:text-[16px] font-semibold">{stat.value}</p>
             </div>
            ))}
    </span>
    </span>
    </div>
    </div>
  )
}

export default Position