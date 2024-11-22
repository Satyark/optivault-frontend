import React from 'react'
import Dropdown from '../Dropdown'
import { chains } from '@/data/tokenData'
import Image from 'next/image';
import { useTokenStore } from '@/stores/tokenNetworkStore';

const Strategy = () => {
    const { dropDownStateNetwork,setDropDownStateNetwork,dropDownStateToken, setDropDownStateToken,selectedNetwork, selectedToken } = useTokenStore();

  return (
    <div className='flex w-full md:pl-[70px] flex-col border-t md:border-none border-gray-700'> 
    <div className='px-2 md:px-[30px] md:border-x md:border-b border-gray-700 border-opacity-70 ml-4 md:ml-10'>
    <span className='flex flex-col my-4 md:mt-10'>  
    <h3 className='text-2xl font-semibold'>Strategy</h3>
    <p className="text-gray-500 text-sm mt-1 md:mt-2">Monitor the performance of the vault for this week's strikes</p>
    <span className='flex flex-col md:flex-row md:gap-[150px] md:my-8'>
    CHART
    </span>
    </span>
    </div>
    </div>
  )
}

export default Strategy;