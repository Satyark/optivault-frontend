"use client";

import { Chain } from '@/data/tokenData';
import { Network, Token, useTokenStore } from '@/stores/tokenNetworkStore';
import Image from 'next/image';
import React, { useState, useEffect, useId, useRef } from 'react';

type DropdownProps = {
  chains: Chain[];
  isNetwork?: boolean;
  value: Chain;
  setValue: (chain: Chain) => void;
  /** id of the visible label ("Network", "Token") that names this picker */
  labelId?: string;
};

const Dropdown = ({ chains, isNetwork, value, setValue, labelId }: DropdownProps) => {
  const [isOpen, setIsOpen] = useState(false);
  const [activeIndex, setActiveIndex] = useState(0);
  const dropdownRef = useRef<HTMLDivElement>(null);
  const buttonRef = useRef<HTMLButtonElement>(null);
  const listRef = useRef<HTMLUListElement>(null);
  const typeahead = useRef({ text: '', time: 0 });
  const { setSelectedNetwork, setSelectedToken } = useTokenStore();

  // Per-instance ids: several pickers can be on the same page.
  const id = useId();
  const buttonId = `${id}-button`;
  const valueId = `${id}-value`;
  const listId = `${id}-list`;
  const optionId = (i: number) => `${id}-option-${i}`;

  const current = value ?? chains[0];
  const displayName = current.name;
  const selectedIndex = Math.max(0, chains.findIndex((c) => c.name === displayName));

  const open = (index = selectedIndex) => {
    setActiveIndex(index);
    setIsOpen(true);
  };

  const close = (returnFocus: boolean) => {
    setIsOpen(false);
    if (returnFocus) buttonRef.current?.focus();
  };

  const handleChain = (chain: Chain) => {
    setValue(chain);
    if (isNetwork) {
      setSelectedNetwork(chain.name.toLowerCase() as Network);  // update network in Zustand
    } else {
      setSelectedToken(chain.name.toLowerCase() as Token);      // update token in Zustand
    }
    close(true);
  };

  // Move focus into the list when it opens, so arrow keys work straight away.
  useEffect(() => {
    if (isOpen) listRef.current?.focus();
  }, [isOpen]);

  // Keep the highlighted option visible in long lists.
  useEffect(() => {
    if (isOpen) document.getElementById(optionId(activeIndex))?.scrollIntoView({ block: 'nearest' });
  }, [isOpen, activeIndex]); // eslint-disable-line react-hooks/exhaustive-deps

  // Close on a pointer press outside (mouse, touch and pen).
  useEffect(() => {
    if (!isOpen) return;
    const handlePointerDown = (event: PointerEvent) => {
      if (dropdownRef.current && event.target instanceof Node && !dropdownRef.current.contains(event.target)) {
        setIsOpen(false);
      }
    };
    document.addEventListener('pointerdown', handlePointerDown);
    return () => document.removeEventListener('pointerdown', handlePointerDown);
  }, [isOpen]);

  // Close when keyboard focus leaves the picker (e.g. Tab / Shift+Tab).
  const handleBlur = (event: React.FocusEvent<HTMLDivElement>) => {
    if (!event.currentTarget.contains(event.relatedTarget as Node | null)) setIsOpen(false);
  };

  const findByTypeahead = (key: string) => {
    const now = Date.now();
    const t = typeahead.current;
    t.text = now - t.time > 500 ? key.toLowerCase() : t.text + key.toLowerCase();
    t.time = now;
    const start = isOpen ? activeIndex + (t.text.length === 1 ? 1 : 0) : selectedIndex;
    for (let n = 0; n < chains.length; n++) {
      const i = (start + n) % chains.length;
      if (chains[i].name.toLowerCase().startsWith(t.text)) return i;
    }
    return -1;
  };

  const handleButtonKeyDown = (event: React.KeyboardEvent<HTMLButtonElement>) => {
    switch (event.key) {
      case 'ArrowDown':
      case 'ArrowUp':
        event.preventDefault();
        open(selectedIndex);
        break;
      case 'Home':
        event.preventDefault();
        open(0);
        break;
      case 'End':
        event.preventDefault();
        open(chains.length - 1);
        break;
      default:
        if (event.key.length === 1 && /\S/.test(event.key) && !event.altKey && !event.ctrlKey && !event.metaKey) {
          const i = findByTypeahead(event.key);
          if (i >= 0) {
            event.preventDefault();
            open(i);
          }
        }
    }
  };

  const handleListKeyDown = (event: React.KeyboardEvent<HTMLUListElement>) => {
    switch (event.key) {
      case 'ArrowDown':
        event.preventDefault();
        setActiveIndex((i) => Math.min(i + 1, chains.length - 1));
        break;
      case 'ArrowUp':
        event.preventDefault();
        setActiveIndex((i) => Math.max(i - 1, 0));
        break;
      case 'Home':
        event.preventDefault();
        setActiveIndex(0);
        break;
      case 'End':
        event.preventDefault();
        setActiveIndex(chains.length - 1);
        break;
      case 'Enter':
      case ' ':
        event.preventDefault();
        handleChain(chains[activeIndex]);
        break;
      case 'Escape':
        event.preventDefault();
        event.stopPropagation(); // don't also close a surrounding modal
        close(true);
        break;
      case 'Tab':
        setIsOpen(false); // let focus move on naturally
        break;
      default:
        if (event.key.length === 1 && !event.altKey && !event.ctrlKey && !event.metaKey) {
          const i = findByTypeahead(event.key);
          if (i >= 0) setActiveIndex(i);
        }
    }
  };

  return (
    <div className="relative text-start mt-2" ref={dropdownRef} onBlur={handleBlur}>
      {/* Dropdown Button */}
      <button
        ref={buttonRef}
        type="button"
        className="flex justify-between w-full px-4 py-2 bg-gray-600 text-[14px] font-manrope text-white focus:outline-none focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
        id={buttonId}
        aria-haspopup="listbox"
        aria-expanded={isOpen}
        aria-controls={listId}
        aria-labelledby={labelId ? `${labelId} ${valueId}` : undefined}
        onClick={() => (isOpen ? close(false) : open())}
        onKeyDown={handleButtonKeyDown}
      >
        <span className='flex justify-center items-center gap-2'>
          <Image src={current.logo} alt='' width={20} height={20} className=''/>
          <span id={valueId}>{displayName}</span>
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
      <ul
        ref={listRef}
        id={listId}
        role="listbox"
        tabIndex={-1}
        aria-labelledby={labelId ?? buttonId}
        aria-activedescendant={isOpen ? optionId(activeIndex) : undefined}
        hidden={!isOpen}
        onKeyDown={handleListKeyDown}
        className="group origin-top-left absolute left-0 w-full shadow-lg bg-gray-600 ring-1 ring-black ring-opacity-5 z-10 py-1 focus:outline-none"
      >
        {chains?.map((chain, i) => {
          const selected = chain.name === displayName;
          return (
            <li
              key={chain.name}
              id={optionId(i)}
              role="option"
              aria-selected={selected}
              className={`flex justify-between items-center gap-2 w-full px-4 py-2 text-sm text-white hover:bg-gray-700 cursor-pointer ${
                i === activeIndex ? 'bg-gray-700 group-focus-visible:outline group-focus-visible:outline-2 group-focus-visible:-outline-offset-2 group-focus-visible:outline-white' : ''
              }`}
              // Keep focus on the list so the click doesn't trigger the focus-out close first.
              onPointerDown={(e) => e.preventDefault()}
              onPointerEnter={() => setActiveIndex(i)}
              onClick={() => handleChain(chain)}
            >
              <span className='flex gap-2'>
                <Image src={chain.logo} alt='' width={20} height={20} />
                {chain.name}
              </span>
              {selected ? (
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  viewBox="0 0 24 24"
                  fill="currentColor"
                  className=''
                  width="24"
                  height="24"
                  aria-hidden="true"
                >
                  <path
                    fillRule="evenodd"
                    d="M20.285 5.707a1 1 0 0 1 0 1.414l-10 10a1 1 0 0 1-1.414 0l-4-4a1 1 0 1 1 1.414-1.414L9.5 14.086l9.293-9.293a1 1 0 0 1 1.492 1.414z"
                    clipRule="evenodd"
                  />
                </svg>
              ) : null}
            </li>
          );
        })}
      </ul>
    </div>
  );
};

export default Dropdown;
