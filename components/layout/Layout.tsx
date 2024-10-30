import React, { PropsWithChildren } from 'react';
import { BackgroundBeams } from '../ui/BackgroundBeems';
import { Outfit } from 'next/font/google';
import NavBar from '../NavBar';

const outfit = Outfit({
  subsets: ['latin'],
  variable: '--font-outfit',
  weight: ['400', '700'],
});

const Layout = ({ children }: PropsWithChildren) => {
  return (
    <div className={`${outfit.variable} font-sans min-h-screen w-full bg-neutral-950 relative flex flex-col items-center justify-start antialiased`}>
        <div className='relative z-10 w-full'>
    <NavBar/>
    <div className='flex items-center justify-center w-full'>
        {children}
    </div>
    </div>
    <BackgroundBeams/>
    </div>
  )
}

export default Layout