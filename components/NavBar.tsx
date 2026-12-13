import Image from 'next/image';
import React, { useEffect, useId, useRef, useState } from 'react';
import { useRouter } from 'next/router';
import { ConnectButton } from '@rainbow-me/rainbowkit';

const options = [
  { name: 'Home', href: '/' },
  { name: 'Markets', href: '/markets' },
  { name: 'Pools', href: '/pools' },
  { name: 'Support', href: '/support' },
];

const focusRing =
  'outline-none focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white';

const NavBar = () => {
  const { pathname } = useRouter();
  const [menuOpen, setMenuOpen] = useState(false);
  const menuId = useId();
  const menuRef = useRef<HTMLDivElement>(null);
  const buttonRef = useRef<HTMLButtonElement>(null);

  const isCurrent = (href: string) =>
    href === '/' ? pathname === '/' : pathname === href || pathname.startsWith(`${href}/`);

  useEffect(() => {
    if (!menuOpen) return;

    // Close when the user clicks or taps anywhere outside the menu and its button.
    const onPointerDown = (event: PointerEvent) => {
      if (!menuRef.current?.contains(event.target as Node)) setMenuOpen(false);
    };
    // Close if the viewport grows to the desktop layout, where the menu is not shown.
    const desktop = window.matchMedia('(min-width: 768px)');
    const onBreakpoint = (event: MediaQueryListEvent) => {
      if (event.matches) setMenuOpen(false);
    };

    document.addEventListener('pointerdown', onPointerDown);
    desktop.addEventListener('change', onBreakpoint);
    return () => {
      document.removeEventListener('pointerdown', onPointerDown);
      desktop.removeEventListener('change', onBreakpoint);
    };
  }, [menuOpen]);

  const onMenuKeyDown = (event: React.KeyboardEvent) => {
    if (event.key === 'Escape' && menuOpen) {
      event.stopPropagation();
      setMenuOpen(false);
      buttonRef.current?.focus();
    }
  };

  // Close when keyboard focus moves out of the menu (e.g. tabbing past the last link).
  const onMenuBlur = (event: React.FocusEvent) => {
    const next = event.relatedTarget as Node | null;
    if (next && !menuRef.current?.contains(next)) setMenuOpen(false);
  };

  return (
    <div className="relative w-full flex items-center justify-between bg-black border-b border-gray-700 border-opacity-70 p-3">
      <div className="flex justify-center items-center text-gray-500 gap-8 ml-4">
        <div ref={menuRef} className="md:hidden" onKeyDown={onMenuKeyDown} onBlur={onMenuBlur}>
          <button
            ref={buttonRef}
            type="button"
            aria-label="Menu"
            aria-expanded={menuOpen}
            aria-controls={menuId}
            onClick={() => setMenuOpen((open) => !open)}
            className={`-ml-2 flex items-center justify-center w-11 h-11 rounded-[10px] text-white hover:text-[#15fe86] ${focusRing}`}
          >
            <svg aria-hidden="true" focusable="false" viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
              {menuOpen ? (
                <path d="M6 6l12 12M18 6L6 18" />
              ) : (
                <path d="M4 7h16M4 12h16M4 17h16" />
              )}
            </svg>
          </button>

          <nav
            id={menuId}
            aria-label="Main"
            hidden={!menuOpen}
            className="absolute top-full left-0 right-0 bg-black border-b border-gray-700 border-opacity-70"
          >
            <ul className="flex flex-col py-2">
              {options.map((option) => (
                <li key={option.href}>
                  <a
                    href={option.href}
                    aria-current={isCurrent(option.href) ? 'page' : undefined}
                    onClick={() => setMenuOpen(false)}
                    className={`block px-7 py-3 text-lg text-gray-500 hover:text-[#15fe86] aria-[current=page]:text-white ${focusRing}`}
                  >
                    {option.name}
                  </a>
                </li>
              ))}
            </ul>
          </nav>
        </div>

        <Image src="/OPTIVAULT.svg" alt="Logo" width={125} height={135} className='mr-2 md:mr-0'/>

        <nav aria-label="Main" className="hidden md:block">
          <ul className="flex items-center gap-8">
            {options.map((option) => (
              <li key={option.href}>
                <a
                  href={option.href}
                  aria-current={isCurrent(option.href) ? 'page' : undefined}
                  className={`hover:cursor-pointer hover:text-[#15fe86] aria-[current=page]:text-white ${focusRing}`}
                >
                  {option.name}
                </a>
              </li>
            ))}
          </ul>
        </nav>
      </div>
      <ConnectButton />
    </div>
  );
};

export default NavBar;
