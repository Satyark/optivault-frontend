import React, { PropsWithChildren } from 'react';
import { BackgroundBeams } from '../ui/BackgroundBeems';
import { Outfit } from 'next/font/google';
import NavBar from '../NavBar';
import NavFooter from '../NavFooter';
import { Press_Start_2P } from "next/font/google";

const pressStart2P = Press_Start_2P({
  weight: "400", // Adjust based on font availability
  subsets: ["latin"],
  display: "swap",
});
const outfit = Outfit({
  subsets: ['latin'],
  variable: '--font-outfit',
  weight: ['400', '700'],
});

const LayoutComponents = ({ children }: PropsWithChildren) => {
  return (
    <div className={`${pressStart2P.className} font-sans min-h-screen w-full bg-neutral-950 relative flex flex-col items-center justify-start antialiased`}>
      <div className='relative z-10 w-full'>
      <div className="fixed top-0 left-0 right-0 z-10">
    <NavBar />
  </div>

  {/* Main Content - Pushes content below the Navbar */}
  <div className="flex-grow flex-col pt-16 pb-16 flex items-center justify-center w-full">
    {children}
  </div>

  {/* Footer - Fixed at the bottom for mobile view */}
  <div className="fixed bottom-0 left-0 right-0 z-10 block sm:hidden">
    <NavFooter />
  </div>
      </div>
    </div>
  )
}

export default LayoutComponents;