import { flexRender, getCoreRowModel, PaginationState, useReactTable } from '@tanstack/react-table';
import { useState } from 'react';
import { marketData} from "@/data/tokenData";
import { columnsMarketGrid } from './columns';

const MarketsGrid = () => {
    const [pagination, setPagination] = useState<PaginationState>({
        pageIndex: 0,
        pageSize: 9,
      });

      const paginatedData = marketData.slice(
        pagination.pageIndex * pagination.pageSize,
        (pagination.pageIndex + 1) * pagination.pageSize
      );
    
      const table = useReactTable({
        data: paginatedData,
        columns: columnsMarketGrid,
        getCoreRowModel: getCoreRowModel(),
        state: { pagination },
        onPaginationChange: setPagination,
        pageCount: Math.ceil(marketData.length / pagination.pageSize),
        manualPagination: true,
      });
    
      const currentPage = pagination.pageIndex + 1;
      const totalPages = Math.ceil(marketData.length / pagination.pageSize);
  return (
    <div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {table.getRowModel().rows.map(row => (
          <div key={row.id}>
            {row.getVisibleCells().map(cell => (
              <div key={cell.id}>
                {flexRender(cell.column.columnDef.cell, cell.getContext())}
              </div>
            ))}
          </div>
        ))}
      </div>


      <div className='flex justify-center items-center text-[16px] gap-2 mt-4'>
          <button className={`text-gray-700 ${!table.getCanPreviousPage() ? 'cursor-not-allowed' : 'cursor-pointer'}`}
          onClick={() => table.previousPage()}
          disabled={!table.getCanPreviousPage()}>
            &lt;
          </button>
          <div className='border border-gray-800 px-5 py-2 rounded-2xl'>
            {table.getState().pagination.pageIndex + 1}

          </div>
          <button 
          className={`text-gray-700 ${!table.getCanNextPage() ? 'cursor-not-allowed' : 'cursor-pointer'}`}
          onClick={() => table.nextPage()}
          disabled={!table.getCanNextPage()}
          >
            &gt;
          </button>
      </div>
    </div>
  )
}

export default MarketsGrid