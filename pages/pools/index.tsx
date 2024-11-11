import LayoutComponents from '@/components/layout/LayoutComponents'
import React from 'react'

const Pools = () => {
  return (
    <LayoutComponents>
    <div className='w-full flex flex-col justify-center items-start py-[70px] pl-[120px] border-b border-gray-700 border-opacity-70 font-semibold'>
        <h1 className='text-6xl'>Pools</h1>
        <p className='text-[20px] text-gray-500'>Grow your crypto with vaults and lending</p>
    </div>
    </LayoutComponents>
  )
}

export default Pools