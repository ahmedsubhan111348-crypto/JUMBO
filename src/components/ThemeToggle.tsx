import {AnimatePresence, motion} from 'motion/react';
import {Moon, Sun} from 'lucide-react';
import {useTheme} from '../hooks/useTheme';

interface ThemeToggleProps {
  className?: string;
}

export function ThemeToggle({className = ''}: ThemeToggleProps) {
  const {isDark, toggleTheme} = useTheme();

  return (
    <button
      type="button"
      onClick={toggleTheme}
      aria-label={isDark ? 'Switch to Luxury White Mode' : 'Switch to Premium Night Mode'}
      title={isDark ? 'Switch to Luxury White Mode' : 'Switch to Premium Night Mode'}
      className={`group relative inline-flex items-center justify-center w-11 h-11 rounded-xl liquid-glass-subtle cursor-pointer overflow-hidden transition-all duration-500 hover:border-[#F26722]/55 dark:hover:border-[#EBCB8B]/55 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F26722] dark:focus-visible:ring-[#EBCB8B] shrink-0 ${className}`}
    >
      {/* Subtle Ambient Glow */}
      <span
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500"
        style={{
          background: isDark
            ? 'radial-gradient(circle, rgba(235, 203, 139, 0.25) 0%, rgba(255, 103, 31, 0.14) 55%, transparent 80%)'
            : 'radial-gradient(circle, rgba(242, 103, 34, 0.22) 0%, rgba(245, 231, 210, 0.35) 55%, transparent 80%)',
        }}
      />

      <AnimatePresence mode="wait" initial={false}>
        {isDark ? (
          <motion.span
            key="moon-icon"
            initial={{rotate: -75, scale: 0.65, opacity: 0}}
            animate={{rotate: 0, scale: 1, opacity: 1}}
            exit={{rotate: 75, scale: 0.65, opacity: 0}}
            transition={{duration: 0.38, ease: [0.16, 1, 0.3, 1]}}
            className="relative z-10 flex items-center justify-center text-[#EBCB8B]"
          >
            <Moon className="w-[18px] h-[18px]" />
          </motion.span>
        ) : (
          <motion.span
            key="sun-icon"
            initial={{rotate: 75, scale: 0.65, opacity: 0}}
            animate={{rotate: 0, scale: 1, opacity: 1}}
            exit={{rotate: -75, scale: 0.65, opacity: 0}}
            transition={{duration: 0.38, ease: [0.16, 1, 0.3, 1]}}
            className="relative z-10 flex items-center justify-center text-[#F26722]"
          >
            <Sun className="w-[18px] h-[18px]" />
          </motion.span>
        )}
      </AnimatePresence>
    </button>
  );
}
