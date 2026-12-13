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


      {/* aria-disabled instead of disabled: a disabled button drops keyboard focus to <body> when you reach the first/last page */}
      <nav aria-label='Markets grid pages' className='flex justify-center items-center text-[16px] gap-2 mt-4'>
          <button type='button' aria-label='Previous page' aria-disabled={!table.getCanPreviousPage()}
          className={`${!table.getCanPreviousPage() ? 'text-gray-700 cursor-not-allowed' : 'text-gray-400 cursor-pointer'} focus:outline-none focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white`}
          onClick={() => { if (table.getCanPreviousPage()) table.previousPage(); }}>
            <span aria-hidden='true'>&lt;</span>
          </button>
          <p className='border border-gray-800 px-5 py-2 rounded-2xl' aria-live='polite' aria-atomic='true'>
            <span className='sr-only'>Page </span>
            {table.getState().pagination.pageIndex + 1}
            <span className='sr-only'> of {Math.max(table.getPageCount(), 1)}</span>
          </p>
          <button type='button' aria-label='Next page' aria-disabled={!table.getCanNextPage()}
          className={`${!table.getCanNextPage() ? 'text-gray-700 cursor-not-allowed' : 'text-gray-400 cursor-pointer'} focus:outline-none focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white`}
          onClick={() => { if (table.getCanNextPage()) table.nextPage(); }}
          >
            <span aria-hidden='true'>&gt;</span>
          </button>
      </nav>
    </div>
  )
}

export default MarketsGrid