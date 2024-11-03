'use client';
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
        <div className='w-auto h-auto md:w-[600px] height-[600px] text-6xl md:text-7xl'>
        Experience the most
        powerful
        <br/>
        <FlipWords words={words}/>
        <br/>
        protocol in Defi

        <p className="mt-4 text-gray-500 text-xl">
          Derive is a decentralized protocol that creates unique and
          programmable on-chain options, perpetuals, and structured products.
        </p>
        
        {/* Button */}
        <p className="mt-5 text-gray-500 text-xl -mb-6 md:-mb-6">Deposit to start earning $DRV</p>
        {isMounted &&(<AnimatedModalDemo/>)}
        {/* <button className="bg-[#15fe86] text-black font-semibold px-8 py-3 transition duration-300 hover:bg-gray-500 hover:text-[#15fe86] text-sm">
          DEPOSIT NOW
        </button> */}

       {/* Stats */}
        <div className="mt-16 grid grid-cols-3 space-x-4">
            {stats.map((stat, index)=>(
               <div key={index} className="border border-gray-700 bg-opacity-25 w-auto md:w-100 py-2 pl-2">
               <p className="text-gray-500 text-sm">{stat.name}</p>
               <p className="text-[20px] font-semibold">{stat.value}</p>
             </div>
            ))}
      </div>
            
        </div>
        <div></div>
    </div>
  )
}

export default Hero;


