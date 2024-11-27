import React from 'react';
import Chart from './Chart';

const Strategy = () => {
  return (
    <div className="flex w-full md:pl-[70px] flex-col border-t md:border-none border-gray-700">
      <div className="px-2 md:px-[30px] md:border-x md:border-b border-gray-700 border-opacity-70 ml-4 md:ml-10">
        <span className="flex flex-col mt-4 md:mt-8">
          <h3 className="text-xl font-semibold">Strategy</h3>
          <p className="text-gray-500 text-[10px] md:text-[12px] mt-1 md:mt-2">
            Monitor the performance of the vault for this week&#39;s strikes
          </p>
          <span className="flex flex-col md:flex-row md:gap-[150p] mt-2 md:my-8 -ml-[50px]">
            <Chart/>
          </span>
        </span>
      </div>
    </div>
  );
};

export default Strategy;
