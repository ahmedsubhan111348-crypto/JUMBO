import {useCallback, useEffect, useState} from 'react';
import {AnimatePresence, motion} from 'motion/react';
import {ShoppingBag} from 'lucide-react';
import {AboutSection} from './components/AboutSection';
import {BrandHighlightsSection} from './components/BrandHighlightsSection';
import {CartDrawer} from './components/CartDrawer';
import {FaqSection} from './components/FaqSection';
import {Footer} from './components/Footer';
import {HeroSection} from './components/HeroSection';
import {LocationSection} from './components/LocationSection';
import {MenuSection} from './components/MenuSection';
import {NAV_SECTIONS, Navbar} from './components/Navbar';
import {Preloader} from './components/Preloader';
import {ReviewsSection} from './components/ReviewsSection';
import {SpecialOffersSection} from './components/SpecialOffersSection';
import {ThemeProvider} from './hooks/useTheme';
import {CartItem, MenuItem} from './types/restaurant';

const CART_STORAGE_KEY = 'jumbo_bites_cart_v1';

function RestaurantExperience() {
  const [preloaderDone, setPreloaderDone] = useState(false);
  const [activeSection, setActiveSection] = useState<string>('home');
  const [cartOpen, setCartOpen] = useState(false);
  const [quotaExceeded, setQuotaExceeded] = useState(false);
  const [toastItem, setToastItem] = useState<string | null>(null);

  const [cart, setCart] = useState<CartItem[]>(() => {
    try {
      const saved =
        window.localStorage.getItem(CART_STORAGE_KEY) ||
        window.localStorage.getItem('five_fast_food_cart_v1');
      if (!saved) return [];
      const parsed = JSON.parse(saved);
      return Array.isArray(parsed) ? parsed : [];
    } catch {
      return [];
    }
  });

  useEffect(() => {
    try {
      window.localStorage.setItem(CART_STORAGE_KEY, JSON.stringify(cart));
    } catch {
      // Ignore storage quota errors
    }
  }, [cart]);

  useEffect(() => {
    const handleQuotaExceeded = () => setQuotaExceeded(true);
    window.addEventListener('gmp-quota-exceeded', handleQuotaExceeded);
    return () =>
      window.removeEventListener('gmp-quota-exceeded', handleQuotaExceeded);
  }, []);

  // Scroll-Spy IntersectionObserver for active nav underline
  useEffect(() => {
    const observers: IntersectionObserver[] = [];
    const sectionIds = NAV_SECTIONS.map((s) => s.id);

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActiveSection(entry.target.id);
          }
        });
      },
      {
        rootMargin: '-38% 0px -48% 0px',
        threshold: 0.01,
      }
    );

    sectionIds.forEach((id) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });
    observers.push(observer);

    return () => {
      observers.forEach((obs) => obs.disconnect());
    };
  }, []);

  const totalItems = cart.reduce((sum, entry) => sum + entry.quantity, 0);

  const handleAddToCart = useCallback((item: MenuItem) => {
    setCart((prev) => {
      const existing = prev.find((entry) => entry.item.id === item.id);
      if (existing) {
        return prev.map((entry) =>
          entry.item.id === item.id
            ? {...entry, quantity: entry.quantity + 1}
            : entry
        );
      }
      return [...prev, {item, quantity: 1}];
    });
    setToastItem(item.name);
  }, []);

  useEffect(() => {
    if (!toastItem) return;
    const timer = window.setTimeout(() => setToastItem(null), 2800);
    return () => window.clearTimeout(timer);
  }, [toastItem]);

  const handleUpdateQuantity = useCallback((itemId: string, delta: number) => {
    setCart((prev) =>
      prev
        .map((entry) =>
          entry.item.id === itemId
            ? {...entry, quantity: entry.quantity + delta}
            : entry
        )
        .filter((entry) => entry.quantity > 0)
    );
  }, []);

  const handleRemoveItem = useCallback((itemId: string) => {
    setCart((prev) => prev.filter((entry) => entry.item.id !== itemId));
  }, []);

  const handleClearCart = useCallback(() => {
    setCart([]);
  }, []);

  const scrollToMenu = useCallback(() => {
    const el = document.getElementById('menu');
    if (el) el.scrollIntoView({behavior: 'smooth', block: 'start'});
  }, []);

  const handleOrderNow = useCallback(() => {
    if (cart.length > 0) {
      setCartOpen(true);
    } else {
      scrollToMenu();
    }
  }, [cart.length, scrollToMenu]);

  return (
    <div className="min-h-screen bg-[#FFFFFF] text-[#171717] dark:bg-[#080808] dark:text-white theme-transition">
      {quotaExceeded && (
        <div className="bg-amber-50 border-b border-amber-200 text-amber-900 px-4 py-2.5 text-xs md:text-sm text-center sticky top-0 z-50 shadow-sm">
          <span>
            Google Maps Platform quota reached. If you are the app owner, visit{' '}
            <a
              href="https://developers.google.com/maps/ai/ai-studio?utm_campaign=gmp_mcp_codeassist_v1_aistudio#quota_exceeded_errors"
              target="_blank"
              rel="noopener noreferrer"
              className="underline font-semibold text-amber-950 hover:text-amber-800"
            >
              maps developer site
            </a>{' '}
            for instructions to update your account.
          </span>
        </div>
      )}

      <Preloader onComplete={() => setPreloaderDone(true)} />

      <Navbar
        activeSection={activeSection}
        cartCount={totalItems}
        onOpenCart={() => setCartOpen(true)}
      />

      <main>
        <HeroSection
          ready={preloaderDone}
          onExploreMenu={scrollToMenu}
          onOrderNow={handleOrderNow}
        />

        <AboutSection />

        <MenuSection cart={cart} onAddToCart={handleAddToCart} />

        <SpecialOffersSection onAddToCart={handleAddToCart} />

        <BrandHighlightsSection />

        <ReviewsSection />

        <FaqSection />

        <LocationSection onOpenCart={() => setCartOpen(true)} />
      </main>

      <Footer onOpenCart={() => setCartOpen(true)} />

      <CartDrawer
        isOpen={cartOpen}
        onClose={() => setCartOpen(false)}
        cart={cart}
        onUpdateQuantity={handleUpdateQuantity}
        onRemoveItem={handleRemoveItem}
        onClearCart={handleClearCart}
        onBrowseMenu={scrollToMenu}
      />

      {/* Dual-Theme Add-to-Cart Feedback Toast */}
      <AnimatePresence>
        {toastItem && !cartOpen && (
          <motion.div
            initial={{opacity: 0, y: 20}}
            animate={{opacity: 1, y: 0}}
            exit={{opacity: 0, y: 16}}
            transition={{duration: 0.25, ease: [0.16, 1, 0.3, 1]}}
            className="fixed bottom-5 left-1/2 -translate-x-1/2 z-40 px-4"
          >
            <div className="liquid-glass-nav rounded-2xl px-4 py-2.5 flex items-center gap-3 shadow-2xl">
              <ShoppingBag className="w-4 h-4 text-[#F26722] dark:text-[#EBCB8B] shrink-0" />
              <span className="font-sans text-xs sm:text-sm text-[#171717] dark:text-white max-w-[200px] sm:max-w-[260px] truncate">
                Added <strong className="font-display font-normal uppercase tracking-[0.02em]">{toastItem}</strong>
              </span>
              <button
                type="button"
                onClick={() => {
                  setToastItem(null);
                  setCartOpen(true);
                }}
                className="font-highlight text-xs font-bold uppercase tracking-[0.08em] text-[#F26722] dark:text-[#FF671F] hover:underline whitespace-nowrap shrink-0 cursor-pointer"
              >
                View Order ({totalItems})
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

export default function App() {
  return (
    <ThemeProvider>
      <RestaurantExperience />
    </ThemeProvider>
  );
}
