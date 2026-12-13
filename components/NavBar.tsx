import Image from 'next/image';
import { useRouter } from 'next/router';
import React, { useCallback, useEffect, useId, useRef, useState } from 'react';
import { ConnectButton } from '@rainbow-me/rainbowkit';

const options = [
  { name: 'Home', href: '/' },
  { name: 'Markets', href: '/markets' },
  { name: 'Pools', href: '/pools' },
  { name: 'Support', href: '/support' },
];

// Tailwind's md breakpoint: at and above it the inline links show and the menu is not needed
const WIDE_QUERY = '(min-width: 768px)';

const focusRing =
  'focus:outline-none focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white';

// Current page is marked with aria-current and shown by more than color (underline + white)
const currentPage = 'aria-[current=page]:text-white aria-[current=page]:underline aria-[current=page]:underline-offset-8';

/*
 * Mobile menu: a native popover (popover="auto" opened by popovertarget).
 * The browser provides toggling with mouse, Enter and Space, Escape and click-outside to close,
 * focus returning to the button, and the expanded state for screen readers.
 * Popover is Baseline Newly available, below this project's Widely available target, so where it is
 * missing the same list falls back to a React-controlled disclosure (hidden + aria-expanded + Escape).
 */
const NavBar = () => {
  const { pathname } = useRouter();
  const menuId = useId();
  const buttonRef = useRef<HTMLButtonElement>(null);
  const menuRef = useRef<HTMLUListElement>(null);
  const navRef = useRef<HTMLElement>(null);
  const [isOpen, setIsOpen] = useState(false);
  const [hasPopover, setHasPopover] = useState(true);

  useEffect(() => {
    setHasPopover('popover' in HTMLElement.prototype);
  }, []);

  // Place the menu just below the button (the header is fixed, so this stays correct while open)
  const positionMenu = useCallback(() => {
    const button = buttonRef.current;
    const menu = menuRef.current;
    if (!button || !menu) return;
    menu.style.top = `${button.getBoundingClientRect().bottom + 8}px`;
  }, []);

  const closeMenu = useCallback(() => {
    const menu = menuRef.current;
    if (hasPopover && menu?.matches(':popover-open')) {
      (menu as HTMLElement & { hidePopover(): void }).hidePopover();
    }
    setIsOpen(false);
  }, [hasPopover]);

  // Native popover: mirror its open state so the icon matches, and position it as it opens
  useEffect(() => {
    const menu = menuRef.current;
    if (!menu || !hasPopover) return;

    const onBeforeToggle = (event: Event) => {
      if ((event as Event & { newState: string }).newState === 'open') positionMenu();
    };
    const onToggle = (event: Event) => {
      setIsOpen((event as Event & { newState: string }).newState === 'open');
    };

    menu.addEventListener('beforetoggle', onBeforeToggle);
    menu.addEventListener('toggle', onToggle);
    return () => {
      menu.removeEventListener('beforetoggle', onBeforeToggle);
      menu.removeEventListener('toggle', onToggle);
    };
  }, [hasPopover, positionMenu]);

  // Close the menu if the viewport grows past the breakpoint, so it can't stay open while hidden
  useEffect(() => {
    const wide = window.matchMedia(WIDE_QUERY);
    const onChange = () => {
      if (wide.matches) closeMenu();
    };
    wide.addEventListener('change', onChange);
    return () => wide.removeEventListener('change', onChange);
  }, [closeMenu]);

  // Fallback only: close on a click or tap outside the navigation (native popover light-dismisses itself)
  useEffect(() => {
    if (hasPopover || !isOpen) return;
    const onPointerDown = (event: PointerEvent) => {
      if (!navRef.current?.contains(event.target as Node)) setIsOpen(false);
    };
    document.addEventListener('pointerdown', onPointerDown);
    return () => document.removeEventListener('pointerdown', onPointerDown);
  }, [hasPopover, isOpen]);

  // Fallback only: the native popover handles clicks and Escape itself
  const onButtonClick = () => {
    if (hasPopover) return;
    if (!isOpen) positionMenu();
    setIsOpen((open) => !open);
  };

  const onNavKeyDown = (event: React.KeyboardEvent) => {
    if (hasPopover || !isOpen || event.key !== 'Escape') return;
    setIsOpen(false);
    buttonRef.current?.focus();
  };

  // Lowercase attribute names: React 18 has no typings or prop mapping for the Popover API
  const buttonPopoverProps = hasPopover
    ? { popovertarget: menuId }
    : { 'aria-expanded': isOpen };
  const menuPopoverProps = hasPopover ? { popover: 'auto' } : { hidden: !isOpen };

  return (
    <header className="w-full flex items-center justify-between bg-black border-b border-gray-700 border-opacity-70 p-3">
      <div className="flex justify-center items-center text-gray-400 gap-4 md:gap-8 ml-4">
        <Image src="/OPTIVAULT.svg" alt="Logo" width={125} height={135} className='mr-2 md:mr-0'/>

        <nav ref={navRef} aria-label="Primary" onKeyDown={onNavKeyDown}>
          {/* Inline links, md and up */}
          <ul className="hidden md:flex items-center gap-8">
            {options.map((option) => (
              <li key={option.href}>
                <a
                  href={option.href}
                  aria-current={pathname === option.href ? 'page' : undefined}
                  className={`hover:cursor-pointer hover:text-white transition-colors ${currentPage} ${focusRing}`}
                >
                  {option.name}
                </a>
              </li>
            ))}
          </ul>

          {/* Menu button, below md. Icon is decorative; the accessible name is "Menu" */}
          <button
            ref={buttonRef}
            type="button"
            aria-label="Menu"
            aria-controls={menuId}
            onClick={onButtonClick}
            {...(buttonPopoverProps as React.ButtonHTMLAttributes<HTMLButtonElement>)}
            className={`md:hidden flex items-center justify-center size-10 rounded-[10px] text-white hover:bg-gray-800 transition-colors ${focusRing}`}
          >
            <svg aria-hidden="true" focusable="false" viewBox="0 0 24 24" className="size-6">
              <path
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                d={isOpen ? 'M6 6l12 12M18 6L6 18' : 'M4 7h16M4 12h16M4 17h16'}
              />
            </svg>
          </button>

          {/* Menu list sits right after its button, so Tab moves straight into it */}
          <ul
            ref={menuRef}
            id={menuId}
            {...(menuPopoverProps as React.HTMLAttributes<HTMLUListElement>)}
            className="md:hidden fixed inset-auto right-4 m-0 z-20 w-[min(80vw,16rem)] max-h-[calc(100dvh-6rem)] overflow-auto p-2 bg-black text-gray-400 border border-gray-700 rounded-[10px] shadow-lg"
          >
            {options.map((option) => (
              <li key={option.href}>
                <a
                  href={option.href}
                  aria-current={pathname === option.href ? 'page' : undefined}
                  className={`block px-4 py-3 rounded-[6px] hover:bg-gray-800 hover:text-white transition-colors ${currentPage} ${focusRing}`}
                >
                  {option.name}
                </a>
              </li>
            ))}
          </ul>
        </nav>
      </div>
      <ConnectButton />
    </header>
  );
};

export default NavBar;
