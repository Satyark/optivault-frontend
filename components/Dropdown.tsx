"use client";

import { Chain } from '@/data/tokenData';
import { Network, Token, useTokenStore } from '@/stores/tokenNetworkStore';
import Image from 'next/image';
import clsx from 'clsx';
import React, { useState, useEffect, useRef, useId } from 'react';

interface DropdownProps {
  chains: Chain[];
  isNetwork?: boolean;
  value: Chain;
  setValue: (chain: Chain) => void;
  /** Accessible name for the picker. Defaults to "Network" or "Token". */
  label?: string;
  /** id of a visible element that labels the picker; takes precedence over `label`. */
  labelId?: string;
}

const TYPEAHEAD_RESET_MS = 500;

/**
 * Select-only combobox (WAI-ARIA APG pattern): focus stays on the trigger button and
 * the highlighted option is exposed with aria-activedescendant.
 */
const Dropdown = ({ chains, isNetwork, value, setValue, label, labelId }: DropdownProps) => {
  const [isOpen, setIsOpen] = useState(false);
  const [activeIndex, setActiveIndex] = useState(0);
  const dropdownRef = useRef<HTMLDivElement>(null);
  const typeahead = useRef({ text: '', timer: 0 });
  const { setSelectedNetwork, setSelectedToken } = useTokenStore();

  const baseId = useId();
  const buttonId = `${baseId}-button`;
  const listboxId = `${baseId}-listbox`;
  const optionId = (index: number) => `${baseId}-option-${index}`;

  const selected = value ?? chains[0];
  const displayName = selected.name;
  const selectedIndex = Math.max(0, chains.findIndex((chain) => chain.name === displayName));
  const accessibleLabel = label ?? (isNetwork ? 'Network' : 'Token');

  const open = (index = selectedIndex) => {
    setActiveIndex(index);
    setIsOpen(true);
  };

  const close = () => setIsOpen(false);

  const handleChain = (chain: Chain) => {
    setValue(chain);
    if (isNetwork) {
      setSelectedNetwork(chain.name.toLowerCase() as Network);  // update network in Zustand
    } else {
      setSelectedToken(chain.name.toLowerCase() as Token);      // update token in Zustand
    }
    close();
  };

  const findByTypeahead = (char: string) => {
    const state = typeahead.current;
    window.clearTimeout(state.timer);
    state.text += char.toLowerCase();
    state.timer = window.setTimeout(() => { state.text = ''; }, TYPEAHEAD_RESET_MS);

    // Search from the option after the current one so repeated keys cycle through matches.
    const start = isOpen ? activeIndex + 1 : selectedIndex + 1;
    const ordered = [...chains.slice(start), ...chains.slice(0, start)];
    const repeated = state.text.split('').every((c) => c === state.text[0]);
    const match =
      ordered.find((chain) => chain.name.toLowerCase().startsWith(state.text)) ??
      (repeated ? ordered.find((chain) => chain.name.toLowerCase().startsWith(state.text[0])) : undefined);
    return match ? chains.indexOf(match) : -1;
  };

  const handleKeyDown = (event: React.KeyboardEvent<HTMLButtonElement>) => {
    const last = chains.length - 1;

    if (!isOpen) {
      switch (event.key) {
        case 'ArrowDown':
        case 'ArrowUp':
        case 'Enter':
        case ' ':
          event.preventDefault();
          open();
          return;
        case 'Home':
          event.preventDefault();
          open(0);
          return;
        case 'End':
          event.preventDefault();
          open(last);
          return;
      }
    } else {
      switch (event.key) {
        case 'ArrowDown':
          event.preventDefault();
          setActiveIndex((i) => Math.min(i + 1, last));
          return;
        case 'ArrowUp':
          event.preventDefault();
          if (event.altKey) {
            handleChain(chains[activeIndex]);
          } else {
            setActiveIndex((i) => Math.max(i - 1, 0));
          }
          return;
        case 'Home':
        case 'PageUp':
          event.preventDefault();
          setActiveIndex(0);
          return;
        case 'End':
        case 'PageDown':
          event.preventDefault();
          setActiveIndex(last);
          return;
        case 'Enter':
        case ' ':
          event.preventDefault();
          handleChain(chains[activeIndex]);
          return;
        case 'Escape':
          event.preventDefault();
          close();
          return;
        case 'Tab':
          // Commit the highlighted option and let focus move on naturally.
          handleChain(chains[activeIndex]);
          return;
      }
    }

    // Printable character: jump to the first option starting with the typed text.
    if (event.key.length === 1 && !event.ctrlKey && !event.metaKey && !event.altKey) {
      const index = findByTypeahead(event.key);
      if (index !== -1) {
        if (isOpen) setActiveIndex(index);
        else open(index);
      }
    }
  };

  // Keep the highlighted option visible if the list ever scrolls.
  useEffect(() => {
    if (!isOpen) return;
    document.getElementById(optionId(activeIndex))?.scrollIntoView({ block: 'nearest' });
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [isOpen, activeIndex]);

  useEffect(() => {
    if (!isOpen) return;
    // Close when the user clicks or taps anywhere outside the dropdown.
    const handlePointerDown = (event: PointerEvent) => {
      if (dropdownRef.current && event.target instanceof Node && !dropdownRef.current.contains(event.target)) {
        setIsOpen(false);
      }
    };
    document.addEventListener('pointerdown', handlePointerDown);
    return () => document.removeEventListener('pointerdown', handlePointerDown);
  }, [isOpen]);

  useEffect(() => () => window.clearTimeout(typeahead.current.timer), []);

  return (
    <div className="relative text-start mt-2" ref={dropdownRef}>
      {/* Dropdown Button */}
      <button
        type="button"
        role="combobox"
        className="flex justify-between w-full px-4 py-2 bg-gray-600 text-[14px] font-manrope text-white outline-none focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
        id={buttonId}
        aria-labelledby={labelId}
        aria-label={labelId ? undefined : accessibleLabel}
        aria-haspopup="listbox"
        aria-expanded={isOpen}
        aria-controls={listboxId}
        aria-activedescendant={isOpen ? optionId(activeIndex) : undefined}
        onClick={() => (isOpen ? close() : open())}
        onKeyDown={handleKeyDown}
        onBlur={close}
      >
        <span className='flex justify-center items-center gap-2'>
          <Image src={selected.logo} alt='' width={20} height={20} />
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

      {/* Dropdown Menu. Kept in the DOM so aria-controls always resolves. */}
      <div
        id={listboxId}
        role="listbox"
        aria-label={accessibleLabel}
        hidden={!isOpen}
        className="origin-top-left absolute left-0 w-full shadow-lg bg-gray-600 ring-1 ring-black ring-opacity-5 z-10 py-1"
        // Keep focus on the combobox button while the pointer interacts with the list.
        onMouseDown={(event) => event.preventDefault()}
      >
        {chains?.map((chain, index) => {
          const isSelected = chain.name === displayName;
          return (
            <div
              key={chain.name}
              id={optionId(index)}
              role="option"
              aria-selected={isSelected}
              className={clsx(
                'flex justify-between items-center gap-2 w-full px-4 py-2 text-sm text-white hover:bg-gray-700 cursor-pointer select-none',
                index === activeIndex && 'bg-gray-700',
              )}
              onPointerMove={() => setActiveIndex(index)}
              onClick={() => handleChain(chain)}
            >
              <span className='flex gap-2'>
                <Image src={chain.logo} alt='' width={20} height={20} />
                {chain.name}
              </span>
              {isSelected ? (
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  viewBox="0 0 24 24"
                  fill="currentColor"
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
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default Dropdown;
