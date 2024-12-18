import CustomConnectButton from '@/components/CustomConnectButton'
import LayoutComponents from '@/components/layout/LayoutComponents'
import VaultTable from '@/components/Table'
import { ConnectButton } from '@rainbow-me/rainbowkit'
import React from 'react'
import { useAccount } from 'wagmi'

const Pools = () => {
  const {isConnected} = useAccount();
  return (
    <LayoutComponents>
     
    <div className='w-full flex flex-col justify-center items-start py-[70px] pl-[20px] md:pl-[120px] border-b border-gray-700 border-opacity-70 font-semibold'>
        <h1 className='text-5xl'>Pools</h1>
        <p className='text-[16px] text-gray-500'>Grow your crypto with vaults and lending</p>
    </div>
    <div className='flex w-full md:px-[70px] flex-col'> 
    <div className='md:px-[30px] md:border-r md:border-l border-gray-700 border-opacity-70 mx-4 md:mx-10'>
    <span className='flex flex-col mt-10'>  
    <h3 className='text-[20px] font-semibold'>Lend USDC</h3>
    <span className='my-10'>
    {!isConnected && (<CustomConnectButton/>)}
    {isConnected && (<button className="bg-[#15fe86] text-black font-semibold px-8 py-3 -mr-6 transition duration-300 hover:bg-gray-500 hover:text-[#15fe86] text-sm">
          SUPPLY USDC
        </button>)}
    </span>  
    </span>
    <VaultTable/>
    </div>
    </div>
    </LayoutComponents>
  )
}

export default Pools