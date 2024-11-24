import React, { useState } from 'react'
import Dropdown from '../Dropdown'
import { chains } from '@/data/tokenData'
import Image from 'next/image';
import { useTokenStore } from '@/stores/tokenNetworkStore';
import { useAccount } from 'wagmi';
import { ConnectButton } from '@rainbow-me/rainbowkit';

interface DepositWithdrawProps {
  vaultName: string;
}

const DepositWithdraw: React.FC<DepositWithdrawProps> = ({vaultName}) => {
  const {isConnected} = useAccount();
  const [depBtnColor, setDepBtnColor] = useState('black');
  const [withBtnColor, setWithBtnColor] = useState('white');
  const [depBg,setDepBg] = useState('white');
  const [withBg,setWithBg] = useState('');
  const { dropDownStateNetwork,setDropDownStateNetwork} = useTokenStore();

  const depBtnClick = ()=>{
    setDepBtnColor('black');
    setDepBg('white');
    setWithBtnColor('white');
    setWithBg('');
  };
  const withBtnClick = ()=>{
    setWithBtnColor('black');
    setWithBg('white');
    setDepBtnColor('white');
    setDepBg('');
  }

  return (
    <div className='flex md:w-2/3 md:pr-[70px] flex-col border-t md:border-none border-gray-700'> 
    <div className='px-6 md:px-[30px] md:border-r md:border-b border-gray-700 border-opacity-70 xs:mr-4 md:mr-10 py-2 md:py-10'>
      <div className='flex mt-4 justify-between'>
        <div>
          <button className={`text-[16px] border border-gray-700 border-opacity-70 hover:border-white
          hover:cursor-pointer p-2 text-${depBtnColor} bg-${depBg}`}
          onClick={()=>depBtnClick()}>Deposit</button>
            <button className={`text-[16px] border border-gray-700 border-opacity-70 hover:border-white
          hover:cursor-pointer p-2 text-${withBtnColor} bg-${withBg}`}
          onClick={()=>withBtnClick()}>Withdraw</button>
        </div>
        <button className='text-[16px] border border-gray-700 border-opacity-70 hover:border-white
            hover:cursor-pointer p-2'>Get {vaultName.split(' ')[0]}</button>
      </div>

    <span className="">
      <p className="text-[14px] mt-6">Network</p>
      <Dropdown chains={chains} isNetwork={true} value={dropDownStateNetwork} setValue={setDropDownStateNetwork} />
      <span className="flex justify-start items-center gap-2">
      {chains.map((chain)=>(<button key={chain.name} className="flex justify-center w-auto px-2 py-2 bg-gray-600 text-[10px] text-white focus:outline-none mt-2"
      onClick={()=>{setDropDownStateNetwork(chain)}}
      >
      <span className='flex gap-1 items-center'>
      <Image src={chain.logo} alt={chain.name} width={12} height={12} />
      {chain.name}
      </span>
    </button>))}
    </span>
    </span>
              
            <span className="">
                  <span className="flex justify-between items-center mt-6">
                  <p className="text-[14px]">Amount</p>
                  </span>
                  <input type="number" className="appearance-none flex justify-between w-full mt-2 px-4 py-2 bg-gray-600 text-[16px] font-manrope text-white focus:outline-none hover:border" placeholder={vaultName ? "0 "+vaultName  : "0 usdc"}/>
              </span>
              <span className='flex justify-center items-center mt-5 mb-5 md:mb-0.5 w-full'>
              {!isConnected && (<ConnectButton/>)}
              </span>
    </div>
    </div>
  )
}

export default DepositWithdraw