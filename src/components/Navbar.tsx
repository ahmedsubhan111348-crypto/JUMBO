import {useEffect, useState} from 'react';
import {AnimatePresence, motion} from 'motion/react';
import {Menu, ShoppingBag, X} from 'lucide-react';
import {FIVE_FAST_FOOD_CONFIG} from '../data/restaurantConfig';
import {MagneticButton} from './MagneticButton';
import {ThemeToggle} from './ThemeToggle';

export interface NavSection {
  id: string;
  label: string;
}

export const NAV_SECTIONS: NavSection[] = [
  {id: 'home', label: 'Home'},
  {id: 'about', label: 'About'},
  {id: 'menu', label: 'Our Menu'},
  {id: 'offers', label: 'Special Offers'},
  {id: 'contact', label: 'Contact'},
];

interface NavbarProps {
  activeSection: string;
  cartCount: number;
  onOpenCart: () => void;
}

export function Navbar({activeSection, cartCount, onOpenCart}: NavbarProps) {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 36);
    };
    handleScroll();
    window.addEventListener('scroll', handleScroll, {passive: true});
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToSection = (id: string) => {
    setMobileOpen(false);
    const target = document.getElementById(id);
    if (target) {
      target.scrollIntoView({behavior: 'smooth', block: 'start'});
    }
  };

  return (
    <>
      <header
        className={`fixed left-0 right-0 z-40 transition-all duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] ${
          scrolled ? 'top-3 sm:top-4 px-4 sm:px-6' : 'top-0 px-4 sm:px-8 pt-3 sm:pt-4'
        }`}
      >
        <div
          className={`mx-auto flex items-center justify-between gap-4 sm:gap-6 lg:gap-8 transition-all duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] ${
            scrolled
              ? 'max-w-5xl rounded-2xl liquid-glass-nav px-4 py-2.5 sm:px-6 sm:py-3'
              : 'max-w-7xl rounded-2xl border border-transparent bg-transparent px-2 py-2.5 sm:px-4'
          }`}
        >
          {/* Zone 1: Single-element Brand Wordmark */}
          <a
            href="#home"
            onClick={(e) => {
              e.preventDefault();
              scrollToSection('home');
            }}
            className="font-hero text-2xl sm:text-[1.75rem] tracking-[0.08em] text-[#171717] dark:text-white hover:text-[#F26722] dark:hover:text-[#EBCB8B] transition-colors duration-300 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F26722] dark:focus-visible:ring-[#EBCB8B] rounded-lg px-1"
          >
            {FIVE_FAST_FOOD_CONFIG.shortName}
          </a>

          {/* Zone 2: Clean Single-Line Navigation Links */}
          <nav
            aria-label="Primary Navigation"
            className="hidden lg:flex items-center gap-7"
          >
            {NAV_SECTIONS.map((item) => {
              const isActive = activeSection === item.id;
              return (
                <a
                  key={item.id}
                  href={`#${item.id}`}
                  onClick={(e) => {
                    e.preventDefault();
                    scrollToSection(item.id);
                  }}
                  className={`relative py-1.5 font-highlight text-xs sm:text-[13px] font-bold uppercase tracking-[0.1em] transition-colors duration-300 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F26722] dark:focus-visible:ring-[#EBCB8B] rounded-md ${
                    isActive
                      ? 'text-[#171717] dark:text-white'
                      : 'text-[#686868] hover:text-[#171717] dark:text-white/65 dark:hover:text-white'
                  }`}
                >
                  {item.label}
                  {isActive && (
                    <motion.span
                      layoutId="navbar-active-underline"
                      transition={{type: 'spring', stiffness: 420, damping: 32}}
                      className="absolute left-0 right-0 -bottom-0.5 h-[2px] rounded-full bg-gradient-to-r from-[#681B20] via-[#F26722] to-[#EBCB8B] dark:from-[#681B20] dark:via-[#FF671F] dark:to-[#EBCB8B]"
                    />
                  )}
                </a>
              );
            })}
          </nav>

          {/* Zone 3: Animated Theme Switcher + Order Bag CTA + Mobile Toggle */}
          <div className="flex items-center gap-2 sm:gap-2.5 shrink-0">
            <ThemeToggle />

            <MagneticButton
              onClick={onOpenCart}
              ariaLabel={`Open order bag with ${cartCount} items`}
              className="relative gap-2 rounded-xl bg-gradient-to-r from-[#681B20] via-[#F26722] to-[#F26722] dark:from-[#681B20] dark:via-[#FF671F] dark:to-[#EBCB8B] px-3.5 sm:px-4 py-2.5 text-xs sm:text-sm font-bold text-white shadow-[0_10px_28px_-6px_rgba(242,103,34,0.38)] dark:shadow-[0_10px_28px_-6px_rgba(255,103,31,0.5)] hover:brightness-110 transition-all"
            >
              <ShoppingBag className="w-4 h-4 shrink-0" />
              <span>Order</span>
              <AnimatePresence mode="popLayout">
                {cartCount > 0 && (
                  <motion.span
                    key={cartCount}
                    initial={{scale: 0.6, opacity: 0}}
                    animate={{scale: 1, opacity: 1}}
                    exit={{scale: 0.6, opacity: 0}}
                    transition={{duration: 0.18}}
                    className="inline-flex items-center justify-center min-w-[20px] h-5 px-1.5 rounded-md bg-white text-[#171717] dark:bg-[#080808] dark:text-[#EBCB8B] text-[11px] font-mono font-bold tabular-nums"
                  >
                    {cartCount}
                  </motion.span>
                )}
              </AnimatePresence>
            </MagneticButton>

            <button
              type="button"
              onClick={() => setMobileOpen((prev) => !prev)}
              aria-expanded={mobileOpen}
              aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
              className="lg:hidden inline-flex items-center justify-center w-11 h-11 rounded-xl liquid-glass-subtle text-[#171717] dark:text-white hover:border-[#F26722]/45 dark:hover:border-[#EBCB8B]/45 transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F26722] dark:focus-visible:ring-[#EBCB8B]"
            >
              {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Floating Glass Navigation Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{opacity: 0, y: -12}}
            animate={{opacity: 1, y: 0}}
            exit={{opacity: 0, y: -12}}
            transition={{duration: 0.25, ease: [0.16, 1, 0.3, 1]}}
            className="fixed inset-x-4 top-20 z-30 lg:hidden rounded-[24px] liquid-glass-nav p-5 shadow-2xl"
          >
            <nav aria-label="Mobile Navigation" className="grid grid-cols-2 gap-2.5">
              {NAV_SECTIONS.map((item) => {
                const isActive = activeSection === item.id;
                return (
                  <a
                    key={item.id}
                    href={`#${item.id}`}
                    onClick={(e) => {
                      e.preventDefault();
                      scrollToSection(item.id);
                    }}
                    className={`flex items-center justify-between rounded-xl px-4 py-3 font-highlight text-xs font-bold uppercase tracking-[0.09em] transition-colors min-h-[44px] ${
                      isActive
                        ? 'bg-[#FFF1E4] border border-[#F26722]/45 text-[#171717] dark:bg-[#FF671F]/18 dark:border-[#EBCB8B]/50 dark:text-white'
                        : 'bg-[#FFF9F3] border border-[#F5E7D2] text-[#686868] hover:text-[#171717] dark:bg-white/[0.04] dark:border-white/[0.08] dark:text-white/80 dark:hover:text-white'
                    }`}
                  >
                    <span className="truncate">{item.label}</span>
                  </a>
                );
              })}
            </nav>

            <div className="mt-4 pt-4 border-t border-[#F5E7D2] dark:border-white/10 flex items-center justify-between text-xs text-[#686868] dark:text-white/65">
              <span>{FIVE_FAST_FOOD_CONFIG.name}</span>
              <span className="text-[#F26722] dark:text-[#EBCB8B] font-semibold">
                WhatsApp Ordering
              </span>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
