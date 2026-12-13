import React, { useId } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { vaultData } from '@/data/tokenData';
import { Tooltip } from "react-tooltip";
import "react-tooltip/dist/react-tooltip.css";
import { useRouter } from 'next/router';


const STRATEGY_DESCRIPTION =
  'Derive allows you to pay network fees in the deposit token so that you dont need to fund your wallet with gas (ETH).';

const vaultHref = (vaultName: string) => `/vault/${encodeURIComponent(vaultName)}`;

const VaultTable: React.FC = () => {
  const arrow ='→';
  const router = useRouter();
  const baseId = useId();

  // The vault name is a real link (keyboard, screen readers, open in new tab).
  // Clicking anywhere else on the row still opens the vault for mouse users.
  const handleRowClick = (event: React.MouseEvent<HTMLTableRowElement>, vaultName: string) => {
    if (event.target instanceof Element && event.target.closest('a, button')) return;
    if (window.getSelection()?.toString()) return; // let people select text without navigating
    const href = vaultHref(vaultName);
    if (event.metaKey || event.ctrlKey) {
      window.open(href, '_blank', 'noopener');
    } else {
      router.push(href);
    }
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
            <th className="px-4"></th>
          </tr>
        </thead>
        <tbody>
          {vaultData.map((item, index) => (
            <tr
              key={index}
              className="border-b border-gray-800 hover:bg-gray-800 hover:bg-opacity-30 hover:cursor-pointer transition-colors"
              onClick={(event)=>handleRowClick(event, item.vault)}
            >
              <td className="p-4 flex items-center mt-2">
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
                      className="outline-none focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
                    >
                      {item.vault}
                    </Link>
                  </p>
                  <p className="text-gray-400 text-[12px]">{item.ticker}</p>
                </div>
              </td>

              <td className="p-4">
                <p className='text-sm'>{item.tvl}</p>
                <p className="text-gray-400 text-[12px]">{item.tokens}</p>
              </td>

              <td className="flex flex-col md:flex-row items-start justify-start gap-2 p-4">
                <span className="text-green-500 text-sm">{item.apy}</span>
                <div className="flex space-x-1 px-1 py-[2px] border border-gray-700 border-opacity-70">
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
              </td>

              <td className="p-4">
                <div className="flex flex-col space-y-1 ">
                  {item.strategy.map((strat, i) => {
                    const tooltipId = `${baseId}-tooltip-${index}-${i}`;
                    return (
                      <React.Fragment key={i}>
                        <button
                          type="button"
                          className="flex w-fit p-1 text-[10px] text-white outline-none focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white border border-gray-700 border-opacity-70 hover:cursor-help"
                          data-tooltip-id={tooltipId}
                          aria-describedby={`${tooltipId}-desc`}
                        >
                          {strat}
                        </button>
                        {/* Always-present description for screen readers; the visual tooltip is hidden from them to avoid reading it twice. */}
                        <span id={`${tooltipId}-desc`} className="sr-only">{STRATEGY_DESCRIPTION}</span>
                        <Tooltip
                          id={tooltipId}
                          className="!p-0"
                          clickable
                          openEvents={{ mouseenter: true, focus: true }}
                          closeEvents={{ mouseleave: true, blur: true }}
                          globalCloseEvents={{ escape: true, clickOutsideAnchor: true }}
                          render={()=>(
                            <div aria-hidden="true" className="w-64 p-3 border border-gray-700 border-opacity-70 bg-neutral-950 text-white text-[12px] shadow-lg">
                              <h3 className="font-semibold mb-1">{strat}</h3>
                              <p>{STRATEGY_DESCRIPTION}</p>
                            </div>
                          )}
                        />
                      </React.Fragment>
                    );
                  })}
                </div>
              </td>

              <td className='py-4 pl-4 hover:cursor-pointer'>
                  <span aria-hidden="true">{arrow}</span>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default VaultTable;
