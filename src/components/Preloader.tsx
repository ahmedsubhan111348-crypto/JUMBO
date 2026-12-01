import {useEffect, useState} from 'react';
import {AnimatePresence, motion} from 'motion/react';
import {FIVE_FAST_FOOD_CONFIG} from '../data/restaurantConfig';
import {useTheme} from '../hooks/useTheme';

interface PreloaderProps {
  onComplete: () => void;
}

export function Preloader({onComplete}: PreloaderProps) {
  const [visible, setVisible] = useState(true);
  const {isDark} = useTheme();

  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const duration = prefersReduced ? 150 : 950;
    const timer = window.setTimeout(() => {
      setVisible(false);
      onComplete();
    }, duration);

    return () => window.clearTimeout(timer);
  }, [onComplete]);

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          key="jumbo-bites-preloader"
          initial={{opacity: 1}}
          exit={{
            opacity: 0,
            transition: {duration: 0.55, ease: [0.16, 1, 0.3, 1]},
          }}
          className="fixed inset-0 z-[100] flex flex-col items-center justify-center bg-[#FFFFFF] dark:bg-[#080808] px-6 theme-transition"
          aria-hidden="true"
        >
          <div
            className="absolute inset-0 pointer-events-none"
            style={{
              background: isDark
                ? 'radial-gradient(circle at 50% 50%, rgba(255, 103, 31, 0.2) 0%, rgba(41, 19, 15, 0.36) 44%, transparent 74%)'
                : 'radial-gradient(circle at 50% 50%, rgba(242, 103, 34, 0.12) 0%, rgba(255, 241, 228, 0.65) 45%, transparent 75%)',
            }}
          />

          <motion.div
            initial={{opacity: 0, y: 12, scale: 0.96}}
            animate={{opacity: 1, y: 0, scale: 1}}
            transition={{duration: 0.55, ease: [0.16, 1, 0.3, 1]}}
            className="relative flex flex-col items-center text-center"
          >
            <span className="font-hero text-5xl sm:text-7xl font-normal tracking-[0.04em] text-[#171717] dark:text-white">
              {FIVE_FAST_FOOD_CONFIG.name}
            </span>
            <span className="mt-3 font-display text-sm sm:text-base font-normal tracking-[0.14em] uppercase text-[#681B20] dark:text-[#EBCB8B]">
              {FIVE_FAST_FOOD_CONFIG.tagline}
            </span>

            <div className="mt-7 w-48 h-[2px] bg-[#F5E7D2] dark:bg-white/10 overflow-hidden rounded-full">
              <motion.div
                initial={{x: '-100%'}}
                animate={{x: '100%'}}
                transition={{duration: 0.85, ease: [0.16, 1, 0.3, 1]}}
                className="w-full h-full bg-gradient-to-r from-[#681B20] via-[#F26722] to-[#EBCB8B] dark:from-[#681B20] dark:via-[#FF671F] dark:to-[#EBCB8B]"
              />
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
