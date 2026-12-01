import {motion, useReducedMotion} from 'motion/react';

interface AnimatedHeadingProps {
  text: string;
  highlightWords?: string[];
  className?: string;
}

export function AnimatedHeading({
  text,
  highlightWords = [],
  className = '',
}: AnimatedHeadingProps) {
  const prefersReduced = useReducedMotion();
  const words = text.split(' ');
  const highlightSet = new Set(highlightWords.map((w) => w.toUpperCase()));

  if (prefersReduced) {
    return (
      <h2
        style={{textWrap: 'balance'}}
        className={`font-display uppercase font-normal tracking-[0.025em] leading-[1.06] text-[#171717] dark:text-white ${className}`}
      >
        {words.map((word, idx) => {
          const clean = word.replace(/[.,!]/g, '').toUpperCase();
          const isHighlight = highlightSet.has(clean);
          return (
            <span key={idx}>
              <span
                className={
                  isHighlight
                    ? 'bg-gradient-to-r from-[#E51B16] via-[#F26722] to-[#FF671F] dark:from-[#FF671F] dark:via-[#FF8C3B] dark:to-[#EBCB8B] bg-clip-text text-transparent dark:drop-shadow-[0_0_24px_rgba(255,103,31,0.3)]'
                    : undefined
                }
              >
                {word}
              </span>
              {idx < words.length - 1 ? ' ' : ''}
            </span>
          );
        })}
      </h2>
    );
  }

  return (
    <h2
      style={{textWrap: 'balance'}}
      className={`font-display uppercase font-normal tracking-[0.025em] leading-[1.06] text-[#171717] dark:text-white ${className}`}
    >
      {words.map((word, idx) => {
        const clean = word.replace(/[.,!]/g, '').toUpperCase();
        const isHighlight = highlightSet.has(clean);

        return (
          <span key={idx} className="inline-block overflow-hidden align-top py-[0.04em] mr-[0.26em] last:mr-0">
            <motion.span
              initial={{y: '105%', opacity: 0}}
              whileInView={{y: '0%', opacity: 1}}
              viewport={{once: true, margin: '-70px'}}
              transition={{
                duration: 0.55,
                delay: idx * 0.055,
                ease: [0.16, 1, 0.3, 1],
              }}
              className={`inline-block ${
                isHighlight
                  ? 'bg-gradient-to-r from-[#E51B16] via-[#F26722] to-[#FF671F] dark:from-[#FF671F] dark:via-[#FF8C3B] dark:to-[#EBCB8B] bg-clip-text text-transparent dark:drop-shadow-[0_0_24px_rgba(255,103,31,0.3)]'
                  : ''
              }`}
            >
              {word}
            </motion.span>
          </span>
        );
      })}
    </h2>
  );
}
