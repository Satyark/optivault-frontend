import React from 'react';
import Image from 'next/image';
import { vaultData } from '@/data/tokenData';
import { Tooltip } from "react-tooltip";
import "react-tooltip/dist/react-tooltip.css";
import { useRouter } from 'next/router';


const VaultTable: React.FC = () => {
  const arrow ='→';
  const router = useRouter();

  const handleRowClick = (vaultName: string) => {
    router.push(`/vault/${encodeURIComponent(vaultName)}`);
  };

  return (
    <div className="overflow-x-auto">
      <table className="min-w-full text-white rounded-lg ">
        <thead>
          <tr className="text-left border-b border-t border-gray-700 text-gray-500 text-[12px]">
            <th className="px-4 py-3">Vault</th>
            <th className="px-4">TVL</th>
            <th className="px-4">APY</th>
            <th className="px-4">Strategy</th>
            <th className="px-4"></th>
          </tr>
        </thead>
        <tbody>
          {vaultData.map((item, index) => (
            <tr
              key={index}
              className="border-b border-gray-800 hover:bg-gray-800 hover:bg-opacity-30 hover:cursor-pointer transition-colors"
              onClick={()=>handleRowClick(item.vault)}
            >
              <td className="p-4 flex items-center mt-2">
                <Image
                  src={item.icons[0]}
                  alt={item.vault}
                  width={28}
                  height={28}
                  className="mr-2 hidden md:block"
                />
                <div>
                  <p className="font-semibold text-[12px]">{item.vault}</p>
                  <p className="text-gray-400 text-[10px]">{item.ticker}</p>
                </div>
              </td>

              <td className="p-4">
                <p className='text-[12px]'>{item.tvl}</p>
                <p className="text-gray-400 text-[10px]">{item.tokens}</p>
              </td>

              <td className="flex flex-col md:flex-row items-start justify-start gap-2 p-4">
                <span className="text-green-500 text-[12px]">{item.apy}</span>
                <div className="flex space-x-1 px-1 py-[2px] border border-gray-700 border-opacity-70">
                  {item.icons.map((icon, i) => (
                    <Image
                      key={i}
                      src={icon}
                      alt="Icon"
                      width={16}
                      height={16}
                      className="inline"
                    />
                  ))}
                </div>
              </td>

              <td className="p-4">
                <div className="flex flex-col space-y-1 ">
                  {item.strategy.map((strat, i) => (
                    <span
                      key={i}
                      className="flex w-fit p-1 text-[10px] text-white focus:outline-none border border-gray-700 border-opacity-70 hover:cursor-help"
                      data-tooltip-id={`tooltip-${i}`}
                    >
                      {strat}
                    </span>
                  ))}
                  {item.strategy.map((strat, i) => (
                  <Tooltip id={`tooltip-${i}`} key={`tooltip-${i}`} 
                  className="!p-0" 
                  render={()=>(
                    <div className="w-64 p-3 border border-gray-700 border-opacity-70 bg-neutral-950 text-white text-[8px] shadow-lg">
                    <h3 className="font-semibold mb-1">{strat}</h3>
                    <p>Derive allows you to pay network fees in the deposit token so that you dont need to fund your wallet with gas (ETH).</p>
                  </div>
                  )}/>
                ))}
                </div>
              </td>


              <td className='py-4 pl-4 hover:cursor-pointer text-[8px]'>
                  {arrow}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default VaultTable;
