import React, { useState } from 'react';
import Image from 'next/image';
import { marketData, vaultData } from '@/data/tokenData';
import { Tooltip } from "react-tooltip";
import "react-tooltip/dist/react-tooltip.css";
import { useRouter } from 'next/router';
import { flexRender, getCoreRowModel, getPaginationRowModel, useReactTable } from '@tanstack/react-table';
import { columnsMarket } from './columns';
import { getPageRange } from '@/utils/getPageRange';


const MarketTable: React.FC = () => {

  const [pagination, setPagination] = useState({
    pageIndex: 0,
    pageSize: 4,
  });
  const table = useReactTable({
    data: marketData,
    columns: columnsMarket,
    getCoreRowModel: getCoreRowModel(),
    getPaginationRowModel: getPaginationRowModel(),
    state: {
      pagination: {
        pageIndex: pagination.pageIndex,
        pageSize: pagination.pageSize,
      },
    },
    onPaginationChange: setPagination,
  });
  const totalPages = table.getPageCount();
  const currentPage = table.getState().pagination.pageIndex;
  console.log('data-->', marketData, getPageRange(currentPage,totalPages))

  return (
    <div className="overflow-x-auto">
      <table className="min-w-full text-white rounded-lg">
        <thead>
          {table.getHeaderGroups().map(headerGroup => (
            <tr
              key={headerGroup.id}
              className="text-left border-b border-t border-gray-700 text-gray-500 text-sm ml"
            >
              {headerGroup.headers.map(header => (
                <th key={header.id} className="px-4 py-3">
                  {flexRender(header.column.columnDef.header, header.getContext())}
                </th>
              ))}
            </tr>
          ))}
        </thead>
        <tbody>
          {table.getRowModel().rows.map(row => (
            <tr
              key={row.id}
              className="border-b border-gray-800 hover:bg-gray-800 hover:bg-opacity-30 hover:cursor-pointer transition-colors text-left items-center"
              // onClick={() => handleRowClick(row.original.vault)}
            >
              {row.getVisibleCells().map(cell => (
                <td key={cell.id} className="align-top">
                  {flexRender(cell.column.columnDef.cell, cell.getContext())}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
      <nav aria-label="Markets table pages" className='flex justify-center items-center text-[16px] gap-2 mt-4'>
          {/* aria-disabled instead of disabled: a disabled button drops keyboard focus to <body> on the first/last page. */}
          <button type="button" aria-label="Previous page"
          className={`text-gray-700 outline-none focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white ${!table.getCanPreviousPage() ? 'cursor-not-allowed' : 'cursor-pointer'}`}
          onClick={() => { if (table.getCanPreviousPage()) table.previousPage(); }}
          aria-disabled={!table.getCanPreviousPage()}>
            <span aria-hidden="true">&lt;</span>
          </button>
          <div className='border border-gray-800 px-5 py-2 rounded-2xl' role="status">
            <span className="sr-only">Page </span>
            {table.getState().pagination.pageIndex + 1}
            <span className="sr-only"> of {Math.max(table.getPageCount(), 1)}</span>
          </div>
          <button type="button" aria-label="Next page"
          className={`text-gray-700 outline-none focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white ${!table.getCanNextPage() ? 'cursor-not-allowed' : 'cursor-pointer'}`}
          onClick={() => { if (table.getCanNextPage()) table.nextPage(); }}
          aria-disabled={!table.getCanNextPage()}
          >
            <span aria-hidden="true">&gt;</span>
          </button>
      </nav>
    </div>
  );
};

export default MarketTable;
