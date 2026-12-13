import LayoutComponents from '@/components/layout/LayoutComponents';
// import Tooltip from '@/components/Tooltip';
import DepositWithdraw from '@/components/vault-components/DepositWithdraw';
import Position from '@/components/vault-components/Position';
import Stratergy from '@/components/vault-components/Stratergy';
import { useRouter } from 'next/router';
import React, { useId } from 'react';
import { Tooltip } from 'react-tooltip';
import "react-tooltip/dist/react-tooltip.css";

const VaultPage: React.FC = () => {
  const router = useRouter();
  const { vault } = router.query;
  const topButtons = ["LIVE", "BULLISH ETH", "PRINCIPAL PROTECTED"];
  const stats = [
    {name: 'TVL', value:'$11,028,493'},
    {name: 'Total Deposited', value:'9,797,238.3 sUSDe'} ];

    const tipBaseId = useId();
    const tagInfo = 'Derive allows you to pay network fees in the deposit token so that you dont need to fund your wallet with gas (ETH).';

    const handleBack = () => {
      router.back();
    };

  return (
    <LayoutComponents>
     
    <div className='w-full flex flex-col justify-center items-start py-[30px] md:py-[50px] pl-[20px] md:pl-[120px] border-b border-gray-700 border-opacity-70 font-semibold'>
      <div className='flex gap-3 mb-10'>
        <button className="flex w-fit p-1 text-[12px] md:p-2 md:text-[14px] text-white focus:outline-none mt-2 border border-gray-700 border-opacity-70 hover:cursor-pointer" onClick={handleBack}>
        ←
        </button>
      {topButtons.map((topButton,i)=>(
        <React.Fragment key={i}>
        {/* A focusable button so keyboard and touch users can open the tooltip too */}
        <button
        type="button"
        className={`flex w-fit p-1 text-[12px] md:p-2 md:text-[14px] text-white focus:outline-none focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white mt-2 border border-gray-700 border-opacity-70 ${topButton=='<' ? 'hover:cursor-pointer' : 'hover:cursor-help'}`}
        data-tooltip-id={`${tipBaseId}-tip-${i}`}
        aria-describedby={`${tipBaseId}-tip-${i}-desc`}
      >
        {topButton}
      </button>
      {/* Always-present description for screen readers; the visual tooltip only exists while open */}
      <span id={`${tipBaseId}-tip-${i}-desc`} hidden>{tagInfo}</span>
      </React.Fragment>
      ))}
      {topButtons.map((topButton, i) => (
                  <Tooltip id={`${tipBaseId}-tip-${i}`} key={`tooltip-${i}`}
                  className="!p-0"
                  openEvents={{ mouseenter: true, focus: true }}
                  closeEvents={{ mouseleave: true, blur: true }}
                  globalCloseEvents={{ escape: true, clickOutsideAnchor: true }}
                  clickable
                  delayHide={150}
                  render={()=>(
                    <div className="w-64 p-3 border border-gray-700 border-opacity-70 bg-neutral-950 text-white text-[12px] shadow-lg">
                    <p className="font-semibold mb-1">{topButton}</p>
                    <p>{tagInfo}</p>
                  </div>
                  )}/>
                ))}
      </div>
        <h1 className='text-6xl'>{vault}</h1>
        <p className='text-[20px] text-gray-500 mr-2'>Grow your sUSDe when the price of ETH goes up</p>

        <div className="mt-12 flex flex-col md:flex-row gap-4">
            {stats.map((stat, index)=>(
               <div key={index} className="border border-gray-700 bg-opacity-25 w-fit md:w-120 py-2 px-2">
               <p className="text-gray-500 text-sm">{stat.name}</p>
               <p className="text-[14px] md:text-[20px] font-semibold">{stat.value}</p>
             </div>
            ))}
      </div>
    </div>
    <Position/>
    <div className='flex flex-col md:flex-row w-full h-full'>
      <Stratergy/>
      {typeof vault === 'string' && <DepositWithdraw vaultName={vault} />}

    </div>
    
    </LayoutComponents>
  );
};

export default VaultPage;
