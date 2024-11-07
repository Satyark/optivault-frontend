"use client";

import { Chain } from '@/data/tokenData';
import { Network, Token, useTokenStore } from '@/stores/tokenNetworkStore';
import Image from 'next/image';
import React, { useState, useEffect, useRef } from 'react';


const Dropdown = ({chains, isNetwork}: {chains: Chain[], isNetwork?: boolean }) => {
  const [isOpen, setIsOpen] = useState(false);
  const [selectedChain, setSelectedChain] = useState<Chain | null>(null);
  const dropdownRef = useRef<HTMLInputElement>(null); // Create a ref for the dropdown container

  const {setSelectedNetwork, setSelectedToken } = useTokenStore();

  const toggleDropdown = () => {
    setIsOpen(!isOpen);
  };

  const handleClickOutside = (event: MouseEvent) => {
    // Ensure event.target is a Node (e.g., Element) and dropdownRef.current is not null
    if (dropdownRef.current && event.target instanceof Node && !dropdownRef.current.contains(event.target)) {
      setIsOpen(false);
    }
  };
  
  const handleChain =(chain: Chain)=>{
    setSelectedChain(chain);
    if (isNetwork) {
      setSelectedNetwork(chain.name.toLowerCase() as Network);  // update network in Zustand
    } else {
      setSelectedToken(chain.name.toLowerCase() as Token);      // update token in Zustand
    }
    setIsOpen(false);
  }
//   useEffect(()=>{
//     setDisplayName(selectedChain? selectedChain.name: chains[0].name);
//   },[])
//  console.log("--->", displayName);
 
  const displayName = selectedChain? selectedChain.name: chains[0].name;

  useEffect(() => {
    // Add event listener for clicks outside of the dropdown
    document.addEventListener('mousedown', handleClickOutside);
    return () => {
      // Remove event listener when the component is unmounted
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, []);

  return (
    <div className="relative text-start mt-2" ref={dropdownRef}>
      {/* Dropdown Button */}
      <button
        type="button"
        className="flex justify-between w-full px-4 py-2 bg-gray-600 text-[14px] font-manrope text-white focus:outline-none"
        id="options-menu"
        aria-expanded={isOpen}
        aria-haspopup="true"
        onClick={toggleDropdown}
      >
        <span className='flex justify-center items-center gap-2'>
          {selectedChain? (
            <Image src={selectedChain.logo} alt='/' width={20} height={20} className=''/>
          ): <Image src={chains[0].logo} alt='/' width={20} height={20} className=''/>}
        {displayName}
        </span>
        <svg
          className="-mr-1 ml-2 h-5 w-5"
          xmlns="http://www.w3.org/2000/svg"
          viewBox="0 0 20 20"
          fill="currentColor"
          aria-hidden="true"
        >
          <path
            fillRule="evenodd"
            d="M5.293 7.293a1 1 0 011.414 0L10 10.586l3.293-3.293a1 1 0 011.414 1.414l-4 4a1 1 0 01-1.414 0l-4-4a1 1 0 010-1.414z"
            clipRule="evenodd"
          />
        </svg>
      </button>

      {/* Dropdown Menu */}
      {isOpen && (
        <div
          className="origin-top-left absolute left-0 w-full shadow-lg bg-gray-600 ring-1 ring-black ring-opacity-5 z-10"
          role="menu"
          aria-orientation="vertical"
          aria-labelledby="options-menu"
        >
          <div className="py-1" role="none">
          {chains?.map((chain) => (
              <button
                key={chain.name}
                className="flex justify-between items-center gap-2 w-full px-4 py-2 text-sm text-white hover:bg-gray-700"
                role="menuitem"
                onClick={() => handleChain(chain)}
              >
                <span className='flex gap-2'>
                <Image src={chain.logo} alt={chain.name} width={20} height={20} />
                {chain.name}
                </span>
                {chain.name == displayName ? (
                  <svg
                  xmlns="http://www.w3.org/2000/svg"
                  viewBox="0 0 24 24"
                  fill="currentColor"
                  className=''
                  width="24"
                  height="24"
                >
                  <path
                    fillRule="evenodd"
                    d="M20.285 5.707a1 1 0 0 1 0 1.414l-10 10a1 1 0 0 1-1.414 0l-4-4a1 1 0 1 1 1.414-1.414L9.5 14.086l9.293-9.293a1 1 0 0 1 1.492 1.414z"
                    clipRule="evenodd"
                  />
                </svg>
                ) : null}
                
              </button>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};

export default Dropdown;