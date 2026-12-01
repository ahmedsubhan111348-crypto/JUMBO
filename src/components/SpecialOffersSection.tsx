import {motion} from 'motion/react';
import {Flame, Plus, Sparkles} from 'lucide-react';
import {ASSETS, FIVE_FAST_FOOD_CONFIG, MENU_ITEMS} from '../data/restaurantConfig';
import {useTheme} from '../hooks/useTheme';
import {MenuItem} from '../types/restaurant';
import {AnimatedHeading} from './AnimatedHeading';
import {AntiGravityCard} from './AntiGravityCard';
import {MagneticButton} from './MagneticButton';
import {SmartImage} from './SmartImage';

interface SpecialOffersSectionProps {
  onAddToCart: (item: MenuItem) => void;
}

export function SpecialOffersSection({onAddToCart}: SpecialOffersSectionProps) {
  const {isDark} = useTheme();
  const featuredOffers = MENU_ITEMS.filter((item) => item.featuredOffer);

  return (
    <section
      id="offers"
      className="relative py-24 sm:py-32 bg-gradient-to-b from-[#FFFFFF] via-[#FFF1E4] to-[#FFFFFF] dark:from-[#080808] dark:via-[#29130F] dark:to-[#080808] overflow-hidden theme-transition"
    >
      {/* Adaptive Warm Lighting */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-20 right-0 w-[680px] h-[540px] rounded-full blur-[165px] opacity-40"
        style={{
          background: isDark
            ? 'radial-gradient(circle, rgba(255, 103, 31, 0.34) 0%, rgba(104, 27, 32, 0.32) 45%, transparent 78%)'
            : 'radial-gradient(circle, rgba(242, 103, 34, 0.18) 0%, rgba(245, 231, 210, 0.85) 52%, transparent 80%)',
        }}
      />

      <div className="relative z-10 max-w-7xl mx-auto px-5 sm:px-8">
        {/* Top Promotional Split Banner */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          <motion.div
            initial={{opacity: 0, y: 20}}
            whileInView={{opacity: 1, y: 0}}
            viewport={{once: true, margin: '-80px'}}
            transition={{duration: 0.6, ease: [0.16, 1, 0.3, 1]}}
            className="lg:col-span-5"
          >
            <div className="flex items-center gap-2 font-display text-sm font-normal uppercase tracking-[0.12em] text-[#681B20] dark:text-[#EBCB8B]">
              <Flame className="w-4 h-4 text-[#F26722] dark:text-[#FF671F]" />
              <span>Special Offers & House Specials</span>
            </div>

            <AnimatedHeading
              text="UNLEASH YOUR CRAVINGS"
              highlightWords={['CRAVINGS']}
              className="mt-4 text-[clamp(2.35rem,4.4vw,4rem)]"
            />

            <p className="mt-4 font-display text-lg sm:text-xl font-normal uppercase tracking-[0.06em] text-[#F26722] dark:text-[#FF671F]">
              BIG FLAVOURS. BIGGER CRAVINGS.
            </p>

            <p className="mt-3 font-sans text-base leading-relaxed text-[#686868] dark:text-white/78">
              Elevate any mealtime with our most-ordered complete combos and group packs—each
              crafted with crispy golden fillets, seasoned fries, and chilled drinks at honest
              everyday menu pricing.
            </p>

            {/* Primary Featured Highlight Block */}
            <div className="mt-8 rounded-[24px] liquid-glass shimmer-border p-6 flex items-center justify-between gap-4">
              <div>
                <div className="font-highlight text-[11px] font-bold uppercase tracking-[0.16em] text-[#F26722] dark:text-[#FF671F]">
                  OUR SPECIAL
                </div>
                <div className="mt-1 font-display uppercase tracking-[0.02em] text-xl font-normal text-[#171717] dark:text-white">
                  Jumbo Special Burger + Fries + Drink
                </div>
                <div className="mt-1 font-highlight text-xl font-bold text-[#F26722] dark:text-[#FF671F] tabular-nums">
                  {FIVE_FAST_FOOD_CONFIG.currency} 600
                </div>
              </div>

              <MagneticButton
                onClick={() => {
                  const special = MENU_ITEMS.find((i) => i.id === 'five-special-combo');
                  if (special) onAddToCart(special);
                }}
                className="rounded-xl bg-gradient-to-r from-[#681B20] via-[#F26722] to-[#F26722] dark:from-[#681B20] dark:via-[#FF671F] dark:to-[#EBCB8B] px-5 py-3 text-xs font-bold tracking-[0.1em] text-white shadow-[0_12px_28px_-8px_rgba(242,103,34,0.45)]"
              >
                ORDER SPECIAL
              </MagneticButton>
            </div>
          </motion.div>

          {/* Right Oversized Combo Photography Showcase */}
          <motion.div
            initial={{opacity: 0, scale: 0.96}}
            whileInView={{opacity: 1, scale: 1}}
            viewport={{once: true, margin: '-80px'}}
            transition={{duration: 0.65, ease: [0.16, 1, 0.3, 1]}}
            className="lg:col-span-7 relative"
          >
            <div className="relative rounded-[28px] shimmer-border overflow-hidden bg-[#15100F] shadow-[0_30px_80px_-20px_rgba(104,27,32,0.22)] dark:shadow-[0_32px_90px_-18px_rgba(0,0,0,0.92)]">
              <SmartImage
                src={ASSETS.specialCombo}
                alt="Jumbo Bites Restaurant gourmet burger, crispy seasoned fries, and chilled drink combo"
                className="w-full aspect-[16/10] object-cover"
              />
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#080808]/85 via-transparent to-[#29130F]/20"
              />
              <div className="absolute bottom-5 left-5 right-5 liquid-glass rounded-2xl px-5 py-4 flex flex-wrap items-center justify-between gap-4">
                <div>
                  <div className="flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-[0.16em] text-[#F26722] dark:text-[#FF671F]">
                    <Sparkles className="w-3.5 h-3.5" />
                    <span>Complete Meal Experience</span>
                  </div>
                  <div className="mt-1 font-display uppercase tracking-[0.02em] text-base sm:text-lg font-normal text-[#171717] dark:text-white">
                    Burgers, Parathas & Fries Made to Crave
                  </div>
                </div>
                <span className="font-mono text-sm font-bold text-[#681B20] dark:text-[#EBCB8B] tabular-nums">
                  From Rs. 500
                </span>
              </div>
            </div>
          </motion.div>
        </div>

        {/* Floating Featured Bundle Cards */}
        <div className="mt-14 grid grid-cols-1 md:grid-cols-3 gap-6">
          {featuredOffers.map((offer) => (
            <AntiGravityCard
              key={offer.id}
              className="liquid-glass shimmer-border shine-sweep p-6 flex flex-col justify-between gap-5"
            >
              <div>
                <div className="flex items-center justify-between gap-2 font-highlight text-[11px]">
                  <span className="uppercase tracking-[0.14em] text-[#686868] dark:text-white/60 font-semibold">
                    {offer.categoryLabel}
                  </span>
                  {offer.tag && (
                    <span className="font-bold tracking-[0.16em] uppercase text-[#F26722] dark:text-[#FF671F]">
                      {offer.tag}
                    </span>
                  )}
                </div>

                <h3 className="mt-3 font-display uppercase tracking-[0.02em] text-xl sm:text-[1.45rem] font-normal text-[#171717] dark:text-white leading-tight">
                  {offer.name}
                </h3>
                <p className="mt-2 font-sans text-sm text-[#686868] dark:text-white/70 leading-relaxed line-clamp-2">
                  {offer.description}
                </p>
              </div>

              <div className="pt-4 border-t border-[#F5E7D2] dark:border-white/12 flex items-center justify-between gap-4">
                <span className="text-xl sm:text-2xl font-bold font-highlight text-[#F26722] dark:text-[#FF671F] tabular-nums">
                  {FIVE_FAST_FOOD_CONFIG.currency} {offer.price.toLocaleString()}
                </span>

                <MagneticButton
                  onClick={() => onAddToCart(offer)}
                  ariaLabel={`Add ${offer.name} to cart`}
                  className="gap-1.5 rounded-xl bg-gradient-to-r from-[#681B20] to-[#F26722] dark:from-[#681B20] dark:to-[#FF671F] px-4 py-2.5 text-xs font-bold tracking-[0.1em] text-white shadow-[0_10px_24px_-8px_rgba(242,103,34,0.42)] hover:brightness-110"
                >
                  <Plus className="w-3.5 h-3.5" />
                  <span>ADD TO CART</span>
                </MagneticButton>
              </div>
            </AntiGravityCard>
          ))}
        </div>
      </div>
    </section>
  );
}
