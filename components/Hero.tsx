import React, { useEffect, useState } from 'react'
import { FlipWords } from './ui/FlipWords'
import { AnimatedModalDemo } from './Modal';

const Hero = () => {
  const [isMounted, setIsMounted] = useState(false);
    const words = ["yield", "lending", "insurance", "trading"];
    const stats = [
        {name: 'Volume', value:'$6.2b'},
        {name: 'TVL', value:'$59.3m'}, 
        {name: 'Trades', value:'484k'}];

    useEffect(() => {
          setIsMounted(true);
      }, []);

  return (
    <div className='max-w-7xl w-full flex justify-start items-center mt-20 md:mt-10 p-5'>
        <div className='w-auto h-auto md:w-[600px] height-[600px] text-4xl md:text-6xl'>
        Experience the most
        powerful
        <br/>
        <FlipWords words={words}/>
        <br/>
        protocol in Defi

        <p className="mt-4 text-gray-500 text-[14px] md:text-[16px]">
          Derive is a decentralized protocol that creates unique and
          programmable on-chain options, perpetuals, and structured products.
        </p>
        
        {/* Button */}
        <p className="mt-5 text-gray-500 text-[12px] md:text-[16px] -mb-2 md:-mb-4">Deposit to start earning $DRV</p>
        {isMounted &&(<AnimatedModalDemo/>)}

       {/* Stats */}
        <div className="mt-8 md:mt-16 grid grid-cols-3 space-x-4">
            {stats.map((stat, index)=>(
               <div key={index} className="border border-gray-700 bg-opacity-25 w-auto md:w-100 py-2 pl-2">
               <p className="text-gray-500 text-[12px] md:text-sm">{stat.name}</p>
               <p className="text-[14px] md:text-[18px] font-semibold">{stat.value}</p>
             </div>
            ))}
      </div>
            
        </div>
        <div></div>
    </div>
  )
}

export default Hero;


