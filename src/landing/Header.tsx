import { useEffect, useState } from 'react';
import FadeContent from '../components/FadeContent';

const navItems = ['Protocol', 'Ecosystem', 'Developers', 'Community'];

export default function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 10);
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = menuOpen ? 'hidden' : '';
    return () => { document.body.style.overflow = ''; };
  }, [menuOpen]);

  return (
    <FadeContent className="sticky top-0 z-50" yOffset={0} duration={0.6}>
      <header
        className={`w-full backdrop-blur-md transition-[background-color,border-color,box-shadow] duration-300 ${
          scrolled || menuOpen
            ? 'border-b border-[#E8E5E0] bg-[#FAFAF8]/95 shadow-[0_1px_3px_rgba(0,0,0,0.04)]'
            : 'border-b border-transparent bg-[#FAFAF8]/[.93]'
        }`}
      >
        <div className="mx-auto flex h-14 max-w-[1440px] items-center justify-between px-5 lg:h-[72px] lg:px-12 xl:px-20">
          <div className="flex items-center gap-2">
            <div className="h-[28px] w-[28px] rounded-[8px] bg-gradient-to-tr from-[#A8D94A] to-[#7BC42E]" />
            <div className="text-[18px] font-semibold tracking-[-0.5px]">nexus</div>
          </div>

          <nav className="hidden items-center gap-7 lg:flex xl:gap-10">
            {navItems.map(item => (
              <a
                key={item}
                className="text-[15px] font-normal text-[#6B6B6B] transition-colors duration-200 hover:text-[#1C1C1C]"
                href="#"
              >
                {item}
              </a>
            ))}
          </nav>

          <div className="flex items-center gap-2 lg:gap-3">
            <a className="text-[15px] font-normal text-[#6B6B6B] transition-colors duration-200 hover:text-[#1C1C1C]" href="#">Sign in</a>
            <a
              className="flex items-center justify-center rounded-[40px] bg-[#1C1C1C] px-[24px] py-[10px] text-[14px] font-medium text-white transition-opacity duration-200 hover:opacity-80"
              href="#"
            >
              Launch App
            </a>

            {/* Mobile hamburger */}
            <button
              className="ml-1 flex h-10 w-10 items-center justify-center rounded-xl text-[#1C1C1C] transition-colors hover:bg-black/5 lg:hidden"
              onClick={() => setMenuOpen(v => !v)}
              aria-label={menuOpen ? 'Close menu' : 'Open menu'}
            >
              <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                {menuOpen ? (
                  <>
                    <line x1="18" y1="6" x2="6" y2="18" />
                    <line x1="6" y1="6" x2="18" y2="18" />
                  </>
                ) : (
                  <>
                    <line x1="4" y1="7" x2="20" y2="7" />
                    <line x1="4" y1="12" x2="20" y2="12" />
                    <line x1="4" y1="17" x2="20" y2="17" />
                  </>
                )}
              </svg>
            </button>
          </div>
        </div>

        {/* Mobile dropdown menu */}
        <div
          className={`overflow-hidden border-t border-[#E8E5E0]/60 transition-[max-height,opacity] duration-300 lg:hidden ${
            menuOpen ? 'max-h-[400px] opacity-100' : 'max-h-0 opacity-0 border-transparent'
          }`}
        >
          <div className="mx-auto flex max-w-[1440px] flex-col gap-1 px-5 py-4">
            {navItems.map(item => (
              <a
                key={item}
                className="rounded-xl px-4 py-3 text-[16px] font-medium text-[#1C1C1C] transition-colors hover:bg-black/[0.03]"
                href="#"
                onClick={() => setMenuOpen(false)}
              >
                {item}
              </a>
            ))}
            <div className="mt-2 border-t border-[#E8E5E0] pt-3">
              <a className="block rounded-xl px-4 py-3 text-[15px] text-[#6B6B6B] transition-colors hover:bg-black/[0.03]" href="#">Sign in</a>
            </div>
          </div>
        </div>
      </header>
    </FadeContent>
  );
}
