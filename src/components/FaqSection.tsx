import {useState} from 'react';
import {AnimatePresence, motion} from 'motion/react';
import {ChevronDown} from 'lucide-react';
import {FAQ_ITEMS, FIVE_FAST_FOOD_CONFIG} from '../data/restaurantConfig';
import {AnimatedHeading} from './AnimatedHeading';

export function FaqSection() {
  const [openId, setOpenId] = useState<string>(FAQ_ITEMS[0].id);

  return (
    <section
      id="faq"
      className="relative py-24 sm:py-28 bg-[#FFFFFF] dark:bg-[#080808] overflow-hidden theme-transition"
    >
      <div className="relative z-10 max-w-4xl mx-auto px-5 sm:px-8">
        <div className="text-center">
          <div className="font-display text-sm font-normal uppercase tracking-[0.12em] text-[#F26722] dark:text-[#EBCB8B]">
            Frequently Asked Questions
          </div>
          <AnimatedHeading
            text="EVERYTHING BEFORE YOU ORDER"
            highlightWords={['ORDER']}
            className="mt-3 text-[clamp(2.1rem,3.8vw,3.4rem)]"
          />
          <p className="mt-3 font-sans text-sm sm:text-base text-[#686868] dark:text-white/68 max-w-xl mx-auto">
            Quick answers on combo inclusions, sharing bundles, and WhatsApp ordering at{' '}
            {FIVE_FAST_FOOD_CONFIG.name}.
          </p>
        </div>

        <div className="mt-12 space-y-4">
          {FAQ_ITEMS.map((item) => {
            const isOpen = openId === item.id;
            return (
              <div
                key={item.id}
                className={`rounded-[22px] transition-colors ${
                  isOpen ? 'liquid-glass shimmer-border' : 'liquid-glass-subtle'
                }`}
              >
                <button
                  type="button"
                  aria-expanded={isOpen}
                  onClick={() => setOpenId(isOpen ? '' : item.id)}
                  className="w-full px-6 py-5 flex items-center justify-between gap-4 text-left cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F26722] dark:focus-visible:ring-[#EBCB8B] rounded-[22px]"
                >
                  <span className="font-display uppercase tracking-[0.02em] text-lg sm:text-xl font-normal text-[#171717] dark:text-white">
                    {item.question}
                  </span>
                  <ChevronDown
                    className={`w-5 h-5 text-[#F26722] dark:text-[#EBCB8B] shrink-0 transition-transform duration-300 ${
                      isOpen ? 'rotate-180' : 'rotate-0'
                    }`}
                  />
                </button>

                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      initial={{height: 0, opacity: 0}}
                      animate={{height: 'auto', opacity: 1}}
                      exit={{height: 0, opacity: 0}}
                      transition={{duration: 0.25, ease: [0.16, 1, 0.3, 1]}}
                      className="overflow-hidden"
                    >
                      <div className="px-6 pb-6 pt-1 text-sm sm:text-base leading-relaxed text-[#686868] dark:text-white/75">
                        {item.answer}
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
