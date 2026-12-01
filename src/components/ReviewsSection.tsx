import {useState} from 'react';
import {motion} from 'motion/react';
import {ChevronLeft, ChevronRight, Quote, Star} from 'lucide-react';
import {FIVE_FAST_FOOD_CONFIG, TESTIMONIALS} from '../data/restaurantConfig';
import {useTheme} from '../hooks/useTheme';
import {AnimatedHeading} from './AnimatedHeading';

export function ReviewsSection() {
  const {isDark} = useTheme();
  const [activeIndex, setActiveIndex] = useState(0);

  return (
    <section
      id="reviews"
      className="relative py-24 sm:py-32 bg-gradient-to-b from-[#FFFFFF] via-[#FFF9F3] to-[#FFFFFF] dark:from-[#080808] dark:via-[#15100F] dark:to-[#080808] overflow-hidden theme-transition"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute right-0 top-1/2 -translate-y-1/2 w-[520px] h-[520px] rounded-full blur-[155px] opacity-30"
        style={{
          background: isDark
            ? 'radial-gradient(circle, rgba(255, 103, 31, 0.24) 0%, rgba(235, 203, 139, 0.12) 55%, transparent 78%)'
            : 'radial-gradient(circle, rgba(242, 103, 34, 0.14) 0%, rgba(245, 231, 210, 0.8) 55%, transparent 78%)',
        }}
      />

      <div className="relative z-10 max-w-7xl mx-auto px-5 sm:px-8">
        <div className="flex flex-wrap items-end justify-between gap-6">
          <div>
            <div className="font-display text-sm font-normal uppercase tracking-[0.12em] text-[#F26722] dark:text-[#EBCB8B]">
              Customer Testimonials
            </div>
            <AnimatedHeading
              text="LOVED FOR EVERY FIRST BITE"
              highlightWords={['FIRST', 'BITE']}
              className="mt-3 text-[clamp(2.2rem,3.9vw,3.5rem)]"
            />
          </div>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() =>
                setActiveIndex(
                  (prev) => (prev - 1 + TESTIMONIALS.length) % TESTIMONIALS.length
                )
              }
              aria-label="Previous testimonial"
              className="w-11 h-11 rounded-xl liquid-glass-subtle flex items-center justify-center text-[#171717] dark:text-white hover:border-[#F26722]/45 dark:hover:border-[#EBCB8B]/45 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F26722] dark:focus-visible:ring-[#EBCB8B]"
            >
              <ChevronLeft className="w-4 h-4" />
            </button>
            <button
              type="button"
              onClick={() =>
                setActiveIndex((prev) => (prev + 1) % TESTIMONIALS.length)
              }
              aria-label="Next testimonial"
              className="w-11 h-11 rounded-xl liquid-glass-subtle flex items-center justify-center text-[#171717] dark:text-white hover:border-[#F26722]/45 dark:hover:border-[#EBCB8B]/45 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F26722] dark:focus-visible:ring-[#EBCB8B]"
            >
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>
        </div>

        <div className="mt-10 grid grid-cols-1 md:grid-cols-3 gap-6">
          {TESTIMONIALS.map((item, idx) => {
            const isFocused = idx === activeIndex;
            return (
              <motion.article
                key={item.id}
                animate={{
                  y: isFocused ? -4 : 0,
                  opacity: isFocused ? 1 : 0.84,
                }}
                transition={{duration: 0.35, ease: [0.16, 1, 0.3, 1]}}
                onClick={() => setActiveIndex(idx)}
                className={`rounded-[24px] p-7 flex flex-col justify-between gap-6 cursor-pointer transition-colors ${
                  isFocused
                    ? 'liquid-glass shimmer-border'
                    : 'liquid-glass-subtle hover:border-[#F26722]/35 dark:hover:border-[#EBCB8B]/30'
                }`}
              >
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <div className="flex items-center gap-1" aria-label="5 out of 5 stars">
                      {[0, 1, 2, 3, 4].map((star) => (
                        <Star
                          key={star}
                          className="w-4 h-4 text-[#F26722] fill-[#F26722] dark:text-[#EBCB8B] dark:fill-[#EBCB8B]"
                        />
                      ))}
                    </div>
                    <Quote className="w-5 h-5 text-[#681B20]/45 dark:text-[#FF671F]/65" />
                  </div>

                  <p className="mt-5 text-sm sm:text-base leading-relaxed text-[#171717]/88 dark:text-white/88">
                    “{item.quote}”
                  </p>
                </div>

                <div className="pt-5 border-t border-[#F5E7D2] dark:border-white/12">
                  <div className="font-display uppercase tracking-[0.03em] text-base font-normal text-[#171717] dark:text-white">
                    {item.author}
                  </div>
                  <div className="mt-1 flex flex-wrap items-center gap-2 font-highlight text-xs text-[#686868] dark:text-white/60">
                    <span>{item.context}</span>
                    <span aria-hidden="true">·</span>
                    <span className="text-[#F26722] dark:text-[#FF671F] font-bold">
                      {item.favoriteItem}
                    </span>
                  </div>
                </div>
              </motion.article>
            );
          })}
        </div>

        <p className="mt-6 text-xs text-[#686868] dark:text-white/45">
          Featured guest stories for {FIVE_FAST_FOOD_CONFIG.name}. Verified live review feeds can
          be linked once store details are configured.
        </p>
      </div>
    </section>
  );
}
