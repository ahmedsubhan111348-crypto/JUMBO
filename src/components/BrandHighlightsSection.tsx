import {motion} from 'motion/react';
import {ASSETS, BRAND_HIGHLIGHTS, FIVE_FAST_FOOD_CONFIG} from '../data/restaurantConfig';
import {useTheme} from '../hooks/useTheme';
import {AnimatedHeading} from './AnimatedHeading';
import {AntiGravityCard} from './AntiGravityCard';
import {SmartImage} from './SmartImage';

const COLLECTION_FRAMES = [
  {
    id: 'col-chapli',
    title: '4 Chapli Burgers',
    category: 'Flame-Seared Classic',
    price: 'Rs. 999',
    image: ASSETS.chapliBurger,
  },
  {
    id: 'col-zinger',
    title: 'Zinger Burger + Fries + Drink',
    category: 'BEST SELLER',
    price: 'Rs. 500',
    image: ASSETS.crispyBurger,
  },
  {
    id: 'col-wraps',
    title: '2 Zinger Wraps',
    category: 'Crispy Tortilla Rolls',
    price: 'Rs. 999',
    image: ASSETS.zingerWrap,
  },
  {
    id: 'col-fries',
    title: '2 Loaded Fries',
    category: 'BEST SELLER',
    price: 'Rs. 999',
    image: ASSETS.loadedFries,
  },
];

export function BrandHighlightsSection() {
  const {isDark} = useTheme();

  return (
    <section
      id="highlights"
      className="relative py-24 sm:py-32 bg-[#FFFFFF] dark:bg-[#080808] overflow-hidden theme-transition"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute left-1/2 top-1/3 -translate-x-1/2 w-[720px] h-[420px] rounded-full blur-[160px] opacity-30"
        style={{
          background: isDark
            ? 'radial-gradient(circle, rgba(235, 203, 139, 0.2) 0%, rgba(104, 27, 32, 0.32) 55%, transparent 80%)'
            : 'radial-gradient(circle, rgba(245, 231, 210, 0.9) 0%, rgba(242, 103, 34, 0.1) 55%, transparent 80%)',
        }}
      />

      <div className="relative z-10 max-w-7xl mx-auto px-5 sm:px-8">
        {/* Header */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
          <div>
            <div className="font-display text-sm font-normal uppercase tracking-[0.12em] text-[#F26722] dark:text-[#EBCB8B]">
              Why Choose {FIVE_FAST_FOOD_CONFIG.name}
            </div>
            <AnimatedHeading
              text="TASTE THE DIFFERENCE"
              highlightWords={['DIFFERENCE']}
              className="mt-3 text-[clamp(2.35rem,4.3vw,3.9rem)]"
            />
          </div>

          <p className="max-w-md font-sans text-xs sm:text-sm leading-relaxed text-[#686868] dark:text-white/70">
            Built around generous portions, crisp texture, and honest menu pricing—from quick
            solo meals to four-person sharing packs.
          </p>
        </div>

        {/* 4 Why Choose / Restaurant Highlights Cards */}
        <div className="mt-12 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {BRAND_HIGHLIGHTS.map((highlight, idx) => (
            <motion.div
              key={highlight.id}
              initial={{opacity: 0, y: 18}}
              whileInView={{opacity: 1, y: 0}}
              viewport={{once: true, margin: '-60px'}}
              transition={{duration: 0.45, delay: idx * 0.06, ease: [0.16, 1, 0.3, 1]}}
              className="rounded-[24px] liquid-glass-subtle p-6 flex flex-col justify-between gap-5 hover:border-[#F26722]/40 dark:hover:border-[#EBCB8B]/38 transition-colors"
            >
              <div>
                <div className="flex items-center justify-between font-highlight text-[11px]">
                  <span className="uppercase tracking-[0.14em] text-[#681B20] dark:text-[#EBCB8B] font-bold">
                    {highlight.subtitle}
                  </span>
                  <span className="font-bold text-[#686868]/60 dark:text-white/40">
                    {highlight.metric}
                  </span>
                </div>
                <h3 className="mt-3 font-display uppercase tracking-[0.02em] text-xl font-normal text-[#171717] dark:text-white leading-tight">
                  {highlight.title}
                </h3>
              </div>

              <p className="font-sans text-sm leading-relaxed text-[#686868] dark:text-white/70">
                {highlight.detail}
              </p>
            </motion.div>
          ))}
        </div>

        {/* Visual Signature Collection Bento */}
        <div className="mt-12 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {COLLECTION_FRAMES.map((item) => (
            <AntiGravityCard
              key={item.id}
              className="liquid-glass shimmer-border shine-sweep group"
            >
              <div className="relative aspect-[4/3] overflow-hidden bg-[#15100F]">
                <SmartImage
                  src={item.image}
                  alt={item.title}
                  className="w-full h-full object-cover transition-transform duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-107"
                />
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#080808]/95 via-[#080808]/35 to-transparent"
                />
                <div className="absolute bottom-4 left-4 right-4 z-20">
                  <div className="font-highlight text-[11px] font-bold uppercase tracking-[0.16em] text-[#FF671F]">
                    {item.category}
                  </div>
                  <div className="mt-1 flex items-center justify-between gap-2">
                    <h3 className="font-display uppercase tracking-[0.02em] text-base sm:text-lg font-normal text-white truncate">
                      {item.title}
                    </h3>
                    <span className="font-highlight text-sm font-bold text-[#FF671F] shrink-0 tabular-nums">
                      {item.price}
                    </span>
                  </div>
                </div>
              </div>
            </AntiGravityCard>
          ))}
        </div>
      </div>
    </section>
  );
}
