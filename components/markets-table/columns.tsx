import { marketData} from "@/data/tokenData";
import { ColumnDef } from "@tanstack/react-table";
import Image from "next/image";
const arrow ='→';
export const columnsMarket: ColumnDef<typeof marketData[0]>[] = [
    {
      header: 'ASSET',
      accessorKey: 'coin_name',
      cell: ({ row }) => (
        <div className="p-4 flex justify-cente items-center">
          <Image
            src={row.original.logo}
            alt={row.original.coin_name}
            width={22}
            height={22}
            className="mr-2 hidden md:block"
          />
          <div>
            <p className="font-semibold text-sm">{row.original.coin_name}</p>
            {/* <p className="text-gray-400 text-[12px]">{row.original.ticker}</p> */}
          </div>
        </div>
      ),
    },
    {
      header: 'TOTAL POOL SIZE',
      accessorKey: 'total_pool_size',
      cell: ({ row }) => (
        <div className="p-4 flex justify-cente items-center">
          <p className="text-sm">{row.original.total_pool_size}</p>
        </div>
      ),
    },
    {
      header: 'TICKETS',
      accessorKey: 'sold',
      cell: ({ row }) => (
        <div className="flex justify-cente items-center gap-2 p-4">
          <span className="text-sm">{row.original.sold}</span>
        </div>
      ),
    },
    {
      header: 'ASSET PRICE',
      accessorKey: 'asset_price',
      cell: ({ row }) => (
        <div className="flex justify-cente items-center gap-2 p-4">
          <p>{row.original.asset_price}</p>
          <span className={`text-sm ${
    row.original.price_change_percentage?.startsWith('+') 
      ? 'text-green-500' 
      : row.original.price_change_percentage?.startsWith('-')
      ? 'text-red-500'
      : ''
  }`}>{row.original.price_change_percentage}</span>
        </div>
      ),
    },
    {
      header: 'EXPIRY',
      accessorKey: 'expiry',
      cell: ({ row }) => (
        <div className="flex justify-cente items-center gap-2 p-4">
          <span className="text-sm">{row.original.expiry}</span>
        </div>
      ),
    },
    {
      header: '',
      id: 'arrow',
      cell: () => <span className="hover:cursor-pointer">{arrow}</span>,
    },
  ];