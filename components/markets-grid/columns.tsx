import { marketData} from "@/data/tokenData";
import { formatExpiryDate } from "@/utils/stringUtils";
import { ColumnDef } from "@tanstack/react-table";
import Image from "next/image";
import { Tooltip } from "react-tooltip";
import CountdownTimer from "../CountDown";

export const columnsMarketGrid: ColumnDef<typeof marketData[0]>[] = [
    {
        accessorKey: 'name',
        cell: ({ row }) => {
          const data = row.original;
          return (
            <div>
            <div className="bg-[#292A2C] rounded-[15px] border border-gray-700 w-full hover:bg-[#4A4A4A] duration-300 ease-in-out transition-colors cursor-pointer">
              <div className="flex justify-between items-center mb-2 px-4 pt-4">
                <span className="flex items-center gap-1">
                 <Image src={data.logo} alt={data.coin_name} width={30} height={30} />
                 <h2 className="font-bold text-[18px]">{data.coin_name}</h2>
                 {/* tooltip */}
                 <Image src='/info.svg' 
                 alt="/" 
                 width={14} height={14} 
                 data-tooltip-id='tooltip-info'/>
                 <Tooltip id="tooltip-info"
                 className="!p-0" 
                 render={()=>(
                   <div className="w-64 p-3 border border-gray-700 border-opacity-70 bg-neutral-950 text-white text-[12px] shadow-lg">
                   {/* <h3 className="font-semibold mb-1">{topButton}</h3> */}
                   <p>{data.tooltip_content}</p>
                 </div>
                 )}/>
               </span>
               <span className="flex items-center gap-2 ">
               <div
                className={`px-2 py-1 rounded-md font-medium text-[14px] border ${
                  data.open_date === '3D'
                    ? 'bg-[#3A0CA3] text-[#4CC9F0] border-[#4CC9F0]/50'
                    : data.open_date === '1W'
                    ? 'bg-[#2EC4B6] text-black border-black/20'
                    : data.open_date === '1D'
                    ? 'bg-[#FF595E] text-white border-white/30'
                    : data.open_date === '2D'
                    ? 'bg-[#FFCA3A] text-black border-black/20'
                    : 'bg-gray-300 text-black border-gray-400/40' // fallback
                }`}
              >
                  {data.open_date}
                </div>
                <span className="flex items-center gap-2 bg-[#00B737]/50 px-2 py-1 rounded-md">
                <Image src='/open.svg' alt="/" width={14} height={14}/>
                <div className="text-white text-[14px] font-medium">
                  OPEN
                </div>
                </span>
                </span>
              </div>
              
              <div className="flex justify-between items-center px-4 pt-4">
                <div className="flex flex-col items-start">
                  <p className="text-sm font-normal opacity-90 leading-[17.5px] text-gray-400">Total Pool Size</p>
                  <div className="text-4xl font-bold text-gray-100">{data.total_pool_size}</div>
                </div>

                <div className="flex flex-col items-end">
                  <p className="text-sm font-normal opacity-90 leading-[17.5px] text-gray-400">Asset Price</p>
                  <div className="text-[20px] font-bold text-gray-100 text-base">{data.asset_price}</div>
                  <p className={`text-sm font-bold opacity-90 leading-[17.5px] ${
                    row.original.price_change_percentage?.startsWith('+') 
                      ? 'text-green-500' 
                      : row.original.price_change_percentage?.startsWith('-')
                      ? 'text-red-500'
                      : ''
                  }`}>{data.price_change} ({data.price_change_percentage})</p>
                </div>
              </div>
              
              <div className="my-4 flex justify-between items-center px-4 pt-4">
                  <div className="flex flex-col">
                  <p className="text-sm font-normal opacity-90 leading-[17.5px] text-gray-400">Expiry</p>
                  <div className="flex mt-1 gap-2">
                    <p className="font-bold text-sm">{formatExpiryDate(data.expiry)}</p>
                    <p className="text-sm font-bold text-gray-300 uppercase">05:35 am</p>
                  </div>
                  </div>

                  <div className="flex items-baseline">
                    <span></span>
                    <span className="flex justify-end items-center mt-4 gap-1.5">
                    <Image src='/ticket.svg' alt="/" width={14} height={14}/>
                    <p className="text-sm font-bold text-gray-300 uppercase">{data.sold} sold</p>
                    </span>
                  </div>
              </div>
                <CountdownTimer expiryDate={data.expiry}/>
            </div>
            </div>
          );
        },
      },
]