import {useRef} from 'react';
import {motion, useScroll, useTransform} from 'motion/react';
import {ASSETS, FIVE_FAST_FOOD_CONFIG} from '../data/restaurantConfig';
import {useTheme} from '../hooks/useTheme';
import {AnimatedHeading} from './AnimatedHeading';
import {SmartImage} from './SmartImage';

export function AboutSection() {
  const {isDark} = useTheme();
  const containerRef = useRef<HTMLElement>(null);
  const {scrollYProgress} = useScroll({
    target: containerRef,
    offset: ['start end', 'end start'],
  });

  const layerPrimaryY = useTransform(scrollYProgress, [0, 1], [24, -24]);
  const layerAccentY = useTransform(scrollYProgress, [0, 1], [-18, 22]);

  return (
    <section
      id="about"
      ref={containerRef}
      className="relative py-24 sm:py-32 overflow-hidden bg-gradient-to-b from-[#FFFFFF] via-[#FFF9F3] to-[#FFFFFF] dark:from-[#080808] dark:via-[#15100F] dark:to-[#080808] theme-transition"
    >
      {/* Adaptive Ambient Glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-1/2 left-1/4 -translate-y-1/2 w-[560px] h-[560px] rounded-full blur-[155px] opacity-40"
        style={{
          background: isDark
            ? 'radial-gradient(circle, rgba(104, 27, 32, 0.38) 0%, rgba(255, 103, 31, 0.14) 48%, transparent 76%)'
            : 'radial-gradient(circle, rgba(245, 231, 210, 0.9) 0%, rgba(242, 103, 34, 0.12) 52%, transparent 78%)',
        }}
      />

      <div className="relative z-10 max-w-7xl mx-auto px-5 sm:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-stretch">
          {/* Left Layered Culinary Composition */}
          <div className="lg:col-span-6 relative min-h-[380px] sm:min-h-[460px] flex items-center">
            <motion.div
              style={{y: layerPrimaryY}}
              className="relative w-full rounded-[28px] shimmer-border overflow-hidden bg-[#15100F] shadow-[0_28px_72px_-20px_rgba(104,27,32,0.22)] dark:shadow-[0_30px_80px_-20px_rgba(0,0,0,0.92)]"
            >
              <SmartImage
                src={ASSETS.aboutCraft}
                alt="Freshly seared burgers and signature house dipping sauces on dark stone"
                className="w-full aspect-[4/3] object-cover"
              />
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#080808]/65 via-transparent to-transparent"
              />
            </motion.div>

            {/* Floating Layered Secondary Photography Card */}
            <motion.div
              style={{y: layerAccentY}}
              className="hidden sm:block absolute -bottom-8 -right-4 lg:-right-8 w-52 lg:w-60 rounded-[22px] liquid-glass p-2.5 shadow-2xl"
            >
              <div className="rounded-2xl overflow-hidden aspect-[4/3]">
                <SmartImage
                  src={ASSETS.kababParatha}
                  alt="4 Kabab Parathas griddled fresh at Jumbo Bites Restaurant"
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="mt-2.5 px-1.5 pb-1 flex items-center justify-between text-xs">
                <span className="text-[#171717] dark:text-white/90 font-semibold">
                  4 Kabab Parathas
                </span>
                <span className="text-[#F26722] dark:text-[#EBCB8B] font-mono font-bold">
                  Rs. 999
                </span>
              </div>
            </motion.div>
          </div>

          {/* Right Editorial Narrative Column */}
          <div className="lg:col-span-6 flex flex-col justify-center">
            <motion.div
              initial={{opacity: 0, y: 24}}
              whileInView={{opacity: 1, y: 0}}
              viewport={{once: true, margin: '-80px'}}
              transition={{duration: 0.65, ease: [0.16, 1, 0.3, 1]}}
            >
              <div className="flex flex-wrap items-center gap-2 font-display text-sm font-normal tracking-[0.12em] uppercase text-[#F26722] dark:text-[#FF671F]">
                <span>About Our Brand</span>
                <span aria-hidden="true" className="text-[#686868]/45 dark:text-white/40">
                  ·
                </span>
                <span className="text-[#681B20] dark:text-[#EBCB8B]">
                  {FIVE_FAST_FOOD_CONFIG.name}
                </span>
              </div>

              <AnimatedHeading
                text="MADE FOR BIG CRAVINGS."
                highlightWords={['BIG', 'CRAVINGS']}
                className="mt-4 text-[clamp(2.35rem,4.3vw,3.9rem)]"
              />

              <p className="mt-5 font-display text-xl sm:text-2xl font-normal uppercase tracking-[0.04em] text-[#681B20] dark:text-[#EBCB8B] leading-snug">
                {FIVE_FAST_FOOD_CONFIG.aboutStory.headline}
              </p>

              <p className="mt-4 font-sans text-base leading-relaxed text-[#686868] dark:text-white/78 max-w-xl">
                {FIVE_FAST_FOOD_CONFIG.aboutStory.body}
              </p>

              {/* Culinary Pillars (Unboxed Editorial Strip) */}
              <div className="mt-10 pt-8 border-t border-[#F5E7D2] dark:border-white/12 grid grid-cols-1 sm:grid-cols-3 gap-6">
                <div>
                  <div className="font-highlight text-xs uppercase tracking-[0.14em] text-[#686868] dark:text-white/50">
                    Signature Focus
                  </div>
                  <div className="mt-1.5 font-display uppercase tracking-[0.03em] text-base font-normal text-[#171717] dark:text-white">
                    Burgers, Parathas & Fries
                  </div>
                </div>
                <div>
                  <div className="font-highlight text-xs uppercase tracking-[0.14em] text-[#686868] dark:text-white/50">
                    Combo Range
                  </div>
                  <div className="mt-1.5 font-highlight text-base font-bold text-[#F26722] dark:text-[#FF671F] tabular-nums">
                    Rs. 500 – Rs. 1,199
                  </div>
                </div>
                <div>
                  <div className="font-highlight text-xs uppercase tracking-[0.14em] text-[#686868] dark:text-white/50">
                    Ordering Flow
                  </div>
                  <div className="mt-1.5 font-display uppercase tracking-[0.03em] text-base font-normal text-[#171717] dark:text-white">
                    Direct WhatsApp Order
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}
