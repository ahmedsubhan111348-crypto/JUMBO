import {useMemo, useState} from 'react';
import {AnimatePresence, motion} from 'motion/react';
import {Check, Plus, ShoppingBag} from 'lucide-react';
import {
  FIVE_FAST_FOOD_CONFIG,
  MENU_CATEGORIES,
  MENU_ITEMS,
} from '../data/restaurantConfig';
import {useTheme} from '../hooks/useTheme';
import {CartItem, MenuCategoryId, MenuItem} from '../types/restaurant';
import {AnimatedHeading} from './AnimatedHeading';
import {AntiGravityCard} from './AntiGravityCard';
import {MagneticButton} from './MagneticButton';
import {SmartImage} from './SmartImage';

interface MenuSectionProps {
  cart: CartItem[];
  onAddToCart: (item: MenuItem) => void;
}

export function MenuSection({cart, onAddToCart}: MenuSectionProps) {
  const {isDark} = useTheme();
  const [activeCategory, setActiveCategory] = useState<MenuCategoryId>('all');
  const [recentlyAddedId, setRecentlyAddedId] = useState<string | null>(null);

  const filteredItems = useMemo(() => {
    if (activeCategory === 'all') return MENU_ITEMS;
    return MENU_ITEMS.filter((item) => item.category === activeCategory);
  }, [activeCategory]);

  const getItemQuantity = (id: string) => {
    const found = cart.find((entry) => entry.item.id === id);
    return found ? found.quantity : 0;
  };

  const handleAdd = (item: MenuItem) => {
    onAddToCart(item);
    setRecentlyAddedId(item.id);
    window.setTimeout(() => {
      setRecentlyAddedId((prev) => (prev === item.id ? null : prev));
    }, 900);
  };

  return (
    <section
      id="menu"
      className="relative py-24 sm:py-32 bg-[#FFFFFF] dark:bg-[#080808] overflow-hidden theme-transition"
    >
      {/* Adaptive Ambient Spotlight */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-16 left-1/2 -translate-x-1/2 w-[820px] h-[380px] rounded-full blur-[165px] opacity-30"
        style={{
          background: isDark
            ? 'radial-gradient(circle, rgba(255, 103, 31, 0.34) 0%, rgba(104, 27, 32, 0.22) 48%, transparent 76%)'
            : 'radial-gradient(circle, rgba(242, 103, 34, 0.16) 0%, rgba(255, 241, 228, 0.85) 52%, transparent 78%)',
        }}
      />

      <div className="relative z-10 max-w-7xl mx-auto px-5 sm:px-8">
        {/* Section Header */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
          <div>
            <div className="flex flex-wrap items-center gap-2 font-display text-sm font-normal tracking-[0.12em] uppercase text-[#F26722] dark:text-[#FF671F]">
              <span>Menu Collection</span>
              <span aria-hidden="true" className="text-[#686868]/45 dark:text-white/40">
                ·
              </span>
              <span className="text-[#681B20] dark:text-[#EBCB8B]">
                9 Crafted Selections
              </span>
            </div>
            <AnimatedHeading
              text="OUR SIGNATURE MENU"
              highlightWords={['SIGNATURE', 'MENU']}
              className="mt-3 text-[clamp(2.35rem,4.3vw,3.9rem)]"
            />
          </div>

          <p className="max-w-md font-sans text-xs sm:text-sm leading-relaxed text-[#686868] dark:text-white/70">
            Explore crisp zinger combos, flaky kabab parathas, chapli burger packs, and molten
            loaded fries—prepared fresh and ready for instant WhatsApp checkout.
          </p>
        </div>

        {/* Category Filter Tabs */}
        <div className="mt-10 flex items-center gap-2 overflow-x-auto pb-2">
          <div
            role="tablist"
            aria-label="Menu Categories"
            className="inline-flex items-center gap-1.5 p-1.5 rounded-2xl liquid-glass-subtle"
          >
            {MENU_CATEGORIES.map((category) => {
              const isSelected = activeCategory === category.id;
              return (
                <button
                  key={category.id}
                  role="tab"
                  aria-selected={isSelected}
                  onClick={() => setActiveCategory(category.id)}
                  className={`relative px-4 py-2.5 font-highlight text-xs sm:text-sm font-bold uppercase tracking-[0.07em] rounded-xl transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F26722] dark:focus-visible:ring-[#EBCB8B] ${
                    isSelected
                      ? 'text-white'
                      : 'text-[#686868] hover:text-[#171717] dark:text-white/70 dark:hover:text-white'
                  }`}
                >
                  {isSelected && (
                    <motion.span
                      layoutId="menu-category-pill"
                      transition={{type: 'spring', stiffness: 380, damping: 30}}
                      className="absolute inset-0 rounded-xl bg-gradient-to-r from-[#681B20] via-[#F26722] to-[#F26722] dark:from-[#681B20] dark:via-[#FF671F] dark:to-[#EBCB8B] shadow-[0_10px_24px_-6px_rgba(242,103,34,0.42)] dark:shadow-[0_10px_24px_-6px_rgba(255,103,31,0.5)]"
                    />
                  )}
                  <span className="relative z-10">{category.label}</span>
                </button>
              );
            })}
          </div>
        </div>

        {/* 3D Interactive Menu Grid */}
        <motion.div
          layout
          className="mt-10 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8"
        >
          <AnimatePresence mode="popLayout">
            {filteredItems.map((item) => {
              const qtyInCart = getItemQuantity(item.id);
              const isJustAdded = recentlyAddedId === item.id;

              return (
                <motion.article
                  key={item.id}
                  layout
                  initial={{opacity: 0, y: 18}}
                  animate={{opacity: 1, y: 0}}
                  exit={{opacity: 0, scale: 0.96}}
                  transition={{duration: 0.35, ease: [0.16, 1, 0.3, 1]}}
                  className="h-full"
                >
                  <AntiGravityCard className="h-full liquid-glass shimmer-border shine-sweep flex flex-col group">
                    {/* Studio Food Photography with Hover Zoom */}
                    <div className="relative overflow-hidden aspect-[4/3] bg-[#15100F]">
                      <SmartImage
                        src={item.image}
                        alt={item.name}
                        className="w-full h-full object-cover transition-transform duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-107"
                      />
                      <div
                        aria-hidden="true"
                        className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#080808]/60 via-transparent to-transparent dark:from-[#080808]/88"
                      />
                    </div>

                    {/* Card Content */}
                    <div className="relative z-20 flex-1 p-6 flex flex-col justify-between">
                      <div>
                        {/* Compact Bold Badges & Category Metadata */}
                        <div className="flex items-center justify-between gap-2 font-highlight text-[11px]">
                          <span className="uppercase tracking-[0.14em] text-[#686868] dark:text-white/65 truncate font-semibold">
                            {item.categoryLabel}
                          </span>
                          {item.tag && (
                            <span
                              className={`font-bold tracking-[0.16em] uppercase whitespace-nowrap shrink-0 ${
                                item.tag === 'OUR SPECIAL'
                                  ? 'text-[#681B20] dark:text-[#FF671F]'
                                  : item.tag === 'POPULAR CHOICE'
                                    ? 'text-[#171717] dark:text-[#EBCB8B]'
                                    : 'text-[#F26722] dark:text-[#FF671F]'
                              }`}
                            >
                              {item.tag}
                            </span>
                          )}
                        </div>

                        <h3 className="mt-2.5 font-display uppercase tracking-[0.02em] text-xl sm:text-[1.45rem] font-normal text-[#171717] dark:text-white leading-tight">
                          {item.name}
                        </h3>

                        <p className="mt-2 font-sans text-sm leading-relaxed text-[#686868] dark:text-white/70 line-clamp-2">
                          {item.description}
                        </p>
                      </div>

                      {/* Price & Add to Cart Row */}
                      <div className="mt-6 pt-5 border-t border-[#F5E7D2] dark:border-white/12 flex items-center justify-between gap-4">
                        <div>
                          <div className="font-highlight text-[10px] font-bold uppercase tracking-[0.16em] text-[#686868] dark:text-white/50">
                            Price
                          </div>
                          <div className="font-highlight text-xl sm:text-2xl font-bold text-[#F26722] dark:text-[#FF671F] tabular-nums dark:drop-shadow-[0_0_16px_rgba(255,103,31,0.28)]">
                            {FIVE_FAST_FOOD_CONFIG.currency} {item.price.toLocaleString()}
                          </div>
                        </div>

                        <MagneticButton
                          onClick={() => handleAdd(item)}
                          ariaLabel={`Add ${item.name} to order`}
                          className={`gap-2 rounded-xl px-4 py-2.5 text-xs font-bold tracking-[0.1em] transition-all ${
                            isJustAdded
                              ? 'bg-[#171717] text-white dark:bg-white dark:text-[#080808]'
                              : 'bg-gradient-to-r from-[#681B20] via-[#F26722] to-[#F26722] dark:from-[#681B20] dark:via-[#FF671F] dark:to-[#EBCB8B] text-white shadow-[0_12px_28px_-8px_rgba(242,103,34,0.4)] dark:shadow-[0_12px_28px_-8px_rgba(255,103,31,0.52)] hover:brightness-110'
                          }`}
                        >
                          {isJustAdded ? (
                            <>
                              <Check className="w-4 h-4" />
                              <span>ADDED</span>
                            </>
                          ) : qtyInCart > 0 ? (
                            <>
                              <ShoppingBag className="w-4 h-4" />
                              <span>ADD ({qtyInCart})</span>
                            </>
                          ) : (
                            <>
                              <Plus className="w-4 h-4" />
                              <span>ADD TO CART</span>
                            </>
                          )}
                        </MagneticButton>
                      </div>
                    </div>
                  </AntiGravityCard>
                </motion.article>
              );
            })}
          </AnimatePresence>
        </motion.div>
      </div>
    </section>
  );
}
