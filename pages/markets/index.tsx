import LayoutComponents from '@/components/layout/LayoutComponents'
import MarketsGrid from '@/components/markets-grid/MarketsGrid'
import MarketTable from '@/components/markets-table/MarketTable'
import VaultTable from '@/components/Table'
import { ConnectButton } from '@rainbow-me/rainbowkit'
import Image from 'next/image'
import React, { useId, useState } from 'react'
import { useAccount } from 'wagmi'

const Markets = () => {
  const {isConnected} = useAccount();
  const [view,setView] = useState<'grid' | 'table'>('grid');
  const resultsId = useId();
  
  return (
    <LayoutComponents>
     
    <div className='w-full flex flex-col justify-center items-start py-[70px] pl-[20px] md:pl-[120px] border-b border-gray-700 border-opacity-70 font-semibold'>
        <h1 className='text-6xl'>Markets</h1>
        <p className='text-[20px] text-gray-500'>Trade your crypto here</p>
    </div>
    <div className='flex w-full md:px-[70px] flex-col'> 
    <div className='md:px-[30px] md:border-r md:border-l border-gray-700 border-opacity-70 mx-4 md:mx-10'>
    <span className='flex flex-col mt-10'>  
    <h3 className='text-2xl font-semibold'>Buy Tickets</h3>
    <div className='flex justify-between items-center'>
    <span className='my-10'>
    {!isConnected && (<ConnectButton/>)}
    {isConnected && (<button className="bg-[#15fe86] text-black font-semibold px-8 py-3 -mr-6 transition duration-300 hover:bg-gray-500 hover:text-[#15fe86] text-sm">
          SUPPLY USDC
        </button>)}
    </span>
    <span className='flex' role="group" aria-label="View">
  <button type="button" aria-pressed={view=='grid'} aria-label="Grid view" aria-controls={resultsId}
    className={`${view=='grid' ? 'bg-[#15fe86]' : 'bg-gray-500'} rounded-[10px] p-2 mr-2 transition duration-300 outline-none focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white`}
    onClick={()=>{setView('grid')}}>
      <Image src='/gridview.svg' alt='' width={14} height={14}/>
    </button>

    <button type="button" aria-pressed={view=='table'} aria-label="Table view" aria-controls={resultsId}
    className={`${view=='table' ? 'bg-[#15fe86]' : 'bg-gray-500'} rounded-[10px] p-2 mr-2 transition duration-300 outline-none focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white`}
    onClick={()=>{setView('table')}}>
      <Image src='/tableview.svg' alt='' width={14} height={14}/>
    </button>
    </span> 
    </div> 
    </span>
    <div id={resultsId}>
    {view=='table' ? <MarketTable/> : <MarketsGrid/>}
    </div>
    </div>
    </div>
    </LayoutComponents>
  )
}

export default Markets