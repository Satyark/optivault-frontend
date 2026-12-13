import React, { useId } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { vaultData } from '@/data/tokenData';
import { Tooltip } from "react-tooltip";
import "react-tooltip/dist/react-tooltip.css";
import { useRouter } from 'next/router';


const VaultTable: React.FC = () => {
  const arrow ='→';
  const router = useRouter();

  const baseId = useId();
  const strategyInfo = 'Derive allows you to pay network fees in the deposit token so that you dont need to fund your wallet with gas (ETH).';
  const vaultHref = (vaultName: string) => `/vault/${encodeURIComponent(vaultName)}`;

  // Mouse users can click anywhere on the row. Keyboard and screen reader users get a real
  // link on the vault name, so the row itself doesn't need to be focusable.
  const handleRowClick = (event: React.MouseEvent<HTMLTableRowElement>, vaultName: string) => {
    const target = event.target as Element;
    if (target.closest('a, button')) return;               // the link / tooltip trigger handle their own clicks
    if (window.getSelection()?.toString()) return;         // allow selecting text in the row
    router.push(vaultHref(vaultName));
  };

  return (
    <div className="overflow-x-auto">
      <table className="min-w-full text-white rounded-lg ">
        <thead>
          <tr className="text-left border-b border-t border-gray-700 text-gray-500 text-sm">
            <th className="px-4 py-3">Vault</th>
            <th className="px-4">TVL</th>
            <th className="px-4">APY</th>
            <th className="px-4">Strategy</th>
            <td className="px-4" aria-hidden="true"></td>
          </tr>
        </thead>
        <tbody>
          {vaultData.map((item, index) => (
            <tr
              key={index}
              className="border-b border-gray-800 hover:bg-gray-800 hover:bg-opacity-30 hover:cursor-pointer has-[a:focus-visible]:bg-gray-800 has-[a:focus-visible]:bg-opacity-30 transition-colors"
              onClick={(e)=>handleRowClick(e, item.vault)}
            >
              <td className="p-4">
                {/* flex lives on an inner wrapper: display:flex on a <td> can drop its cell semantics */}
                <div className="flex items-center mt-2">
                  <Image
                    src={item.icons[0]}
                    alt=""
                    width={28}
                    height={28}
                    className="mr-2 hidden md:block"
                  />
                  <div>
                    <p className="font-semibold text-sm">
                      <Link
                        href={vaultHref(item.vault)}
                        className="focus:outline-none focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
                      >
                        {item.vault}
                      </Link>
                    </p>
                    <p className="text-gray-400 text-[12px]">{item.ticker}</p>
                  </div>
                </div>
              </td>

              <td className="p-4">
                <p className='text-sm'>{item.tvl}</p>
                <p className="text-gray-400 text-[12px]">{item.tokens}</p>
              </td>

              <td className="p-4 align-bottom">
                <div className="flex flex-col md:flex-row items-start justify-start gap-2">
                  <span className="text-green-500 text-sm">{item.apy}</span>
                  <div className="flex space-x-1 px-1 py-[2px] border border-gray-700 border-opacity-70" aria-hidden="true">
                    {item.icons.map((icon, i) => (
                      <Image
                        key={i}
                        src={icon}
                        alt=""
                        width={16}
                        height={16}
                        className="inline"
                      />
                    ))}
                  </div>
                </div>
              </td>

              <td className="p-4">
                <div className="flex flex-col space-y-1 ">
                  {item.strategy.map((strat, i) => {
                    const tipId = `${baseId}-tip-${index}-${i}`;
                    return (
                      <React.Fragment key={i}>
                        {/* A focusable button so keyboard and touch users can open the tooltip too */}
                        <button
                          type="button"
                          className="flex w-fit p-1 text-[10px] text-white focus:outline-none focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white border border-gray-700 border-opacity-70 hover:cursor-help"
                          data-tooltip-id={tipId}
                          aria-describedby={`${tipId}-desc`}
                        >
                          {strat}
                        </button>
                        {/* Always-present description for screen readers; the visual tooltip only exists while open */}
                        <span id={`${tipId}-desc`} hidden>{strategyInfo}</span>
                      </React.Fragment>
                    );
                  })}
                  {item.strategy.map((strat, i) => (
                  <Tooltip id={`${baseId}-tip-${index}-${i}`} key={`tooltip-${i}`}
                  className="!p-0"
                  openEvents={{ mouseenter: true, focus: true }}
                  closeEvents={{ mouseleave: true, blur: true }}
                  globalCloseEvents={{ escape: true, clickOutsideAnchor: true }}
                  clickable
                  delayHide={150}
                  render={()=>(
                    <div className="w-64 p-3 border border-gray-700 border-opacity-70 bg-neutral-950 text-white text-[12px] shadow-lg">
                    <p className="font-semibold mb-1">{strat}</p>
                    <p>{strategyInfo}</p>
                  </div>
                  )}/>
                ))}
                </div>
              </td>

              <td className='py-4 pl-4 hover:cursor-pointer' aria-hidden="true">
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
