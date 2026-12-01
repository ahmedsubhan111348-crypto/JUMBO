import {useEffect, useRef, useState} from 'react';
import gsap from 'gsap';
import {ArrowRight, Flame, Sparkles, UtensilsCrossed} from 'lucide-react';
import {ASSETS, FIVE_FAST_FOOD_CONFIG} from '../data/restaurantConfig';
import {useTheme} from '../hooks/useTheme';
import {MagneticButton} from './MagneticButton';
import {SmartImage} from './SmartImage';

interface HeroSectionProps {
  ready: boolean;
  onExploreMenu: () => void;
  onOrderNow: () => void;
}

export function HeroSection({ready, onExploreMenu, onOrderNow}: HeroSectionProps) {
  const {isDark} = useTheme();
  const sectionRef = useRef<HTMLElement>(null);
  const bgGlowRef = useRef<HTMLDivElement>(null);
  const kickerRef = useRef<HTMLDivElement>(null);
  const headlineRef = useRef<HTMLHeadingElement>(null);
  const subheadRef = useRef<HTMLParagraphElement>(null);
  const foodStageRef = useRef<HTMLDivElement>(null);
  const ctaRef = useRef<HTMLDivElement>(null);
  const glassCardsRef = useRef<HTMLDivElement>(null);

  const [mouseTilt, setMouseTilt] = useState({x: 0, y: 0, cursorX: 50, cursorY: 50});

  useEffect(() => {
    if (!ready) return;
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) return;

    const ctx = gsap.context(() => {
      const tl = gsap.timeline({defaults: {ease: 'power3.out'}});

      tl.fromTo(
        bgGlowRef.current,
        {opacity: 0, scale: 0.94},
        {opacity: 1, scale: 1, duration: 0.85}
      )
        .fromTo(
          kickerRef.current,
          {opacity: 0, y: 16},
          {opacity: 1, y: 0, duration: 0.55},
          '-=0.45'
        )
        .fromTo(
          headlineRef.current?.querySelectorAll('.hero-line') || headlineRef.current,
          {opacity: 0, y: 38},
          {opacity: 1, y: 0, duration: 0.72, stagger: 0.11},
          '-=0.3'
        )
        .fromTo(
          subheadRef.current,
          {opacity: 0, y: 18},
          {opacity: 1, y: 0, duration: 0.6},
          '-=0.4'
        )
        .fromTo(
          foodStageRef.current,
          {opacity: 0, y: 36, scale: 0.93},
          {opacity: 1, y: 0, scale: 1, duration: 0.95, ease: 'expo.out'},
          '-=0.5'
        )
        .fromTo(
          ctaRef.current,
          {opacity: 0, y: 18},
          {opacity: 1, y: 0, duration: 0.55},
          '-=0.55'
        )
        .fromTo(
          glassCardsRef.current,
          {opacity: 0, y: 16},
          {opacity: 1, y: 0, duration: 0.6},
          '-=0.35'
        );
    }, sectionRef);

    return () => ctx.revert();
  }, [ready]);

  const handleMouseMove = (e: React.MouseEvent<HTMLElement>) => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const rect = e.currentTarget.getBoundingClientRect();
    const normX = (e.clientX - rect.left) / rect.width;
    const normY = (e.clientY - rect.top) / rect.height;
    setMouseTilt({
      x: (normX - 0.5) * 18,
      y: (normY - 0.5) * 14,
      cursorX: normX * 100,
      cursorY: normY * 100,
    });
  };

  const handleMouseLeave = () => {
    setMouseTilt({x: 0, y: 0, cursorX: 50, cursorY: 50});
  };

  return (
    <section
      id="home"
      ref={sectionRef}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      className="relative min-h-screen flex items-center pt-28 pb-16 lg:pt-32 lg:pb-24 overflow-hidden bg-[#FFFFFF] dark:bg-[#080808] theme-transition"
    >
      {/* Adaptive Dual-Theme Cinematic Ambient Backdrop */}
      <div
        ref={bgGlowRef}
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
      >
        <div
          className="absolute -top-24 right-[-10%] w-[680px] h-[680px] rounded-full blur-[150px] transition-opacity duration-500"
          style={{
            background: isDark
              ? 'radial-gradient(circle, rgba(255, 103, 31, 0.24) 0%, rgba(104, 27, 32, 0.22) 44%, rgba(41, 19, 15, 0.16) 66%, transparent 80%)'
              : 'radial-gradient(circle, rgba(242, 103, 34, 0.16) 0%, rgba(255, 241, 228, 0.85) 48%, transparent 78%)',
          }}
        />
        <div
          className="absolute bottom-[-16%] left-[-8%] w-[580px] h-[580px] rounded-full blur-[145px] transition-opacity duration-500"
          style={{
            background: isDark
              ? 'radial-gradient(circle, rgba(104, 27, 32, 0.36) 0%, rgba(235, 203, 139, 0.12) 48%, transparent 78%)'
              : 'radial-gradient(circle, rgba(245, 231, 210, 0.85) 0%, rgba(255, 249, 243, 0.7) 52%, transparent 78%)',
          }}
        />
        {/* Subtle cursor-following glow */}
        <div
          className="hidden lg:block absolute inset-0 transition-opacity duration-500"
          style={{
            background: isDark
              ? `radial-gradient(520px circle at ${mouseTilt.cursorX}% ${mouseTilt.cursorY}%, rgba(235, 203, 139, 0.08), rgba(255, 103, 31, 0.05) 40%, transparent 70%)`
              : `radial-gradient(520px circle at ${mouseTilt.cursorX}% ${mouseTilt.cursorY}%, rgba(242, 103, 34, 0.07), rgba(245, 231, 210, 0.22) 42%, transparent 70%)`,
          }}
        />
        {/* Subtle floating decorative embers */}
        <div className="hidden sm:block absolute inset-0 overflow-hidden">
          {[
            {left: '16%', bottom: '14%', delay: '0s', dur: '7s', size: 4},
            {left: '52%', bottom: '10%', delay: '1.8s', dur: '8.5s', size: 3},
            {left: '73%', bottom: '20%', delay: '0.9s', dur: '6.5s', size: 5},
            {left: '86%', bottom: '16%', delay: '2.7s', dur: '7.5s', size: 3},
            {left: '36%', bottom: '18%', delay: '1.3s', dur: '7.8s', size: 3},
          ].map((p, idx) => (
            <span
              key={idx}
              style={{
                left: p.left,
                bottom: p.bottom,
                width: `${p.size}px`,
                height: `${p.size}px`,
                animation: `ember-drift ${p.dur} ease-in-out ${p.delay} infinite`,
              }}
              className="absolute rounded-full bg-gradient-to-tr from-[#F26722] via-[#F5E7D2] to-[#681B20] dark:from-[#FF671F] dark:via-[#EBCB8B] dark:to-white opacity-0 blur-[0.5px]"
            />
          ))}
        </div>
      </div>

      <div className="relative z-10 max-w-7xl mx-auto w-full px-5 sm:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-10 items-center">
          {/* Left Typography & CTA Column */}
          <div className="lg:col-span-6 flex flex-col items-start">
            <div
              ref={kickerRef}
              className="flex flex-wrap items-center gap-2.5 font-display text-sm sm:text-base font-normal tracking-[0.12em] uppercase text-[#681B20] dark:text-[#EBCB8B]"
            >
              <span>{FIVE_FAST_FOOD_CONFIG.name}</span>
              <span aria-hidden="true" className="text-[#686868]/45 dark:text-white/40">
                ·
              </span>
              <span className="text-[#F26722] dark:text-[#FF671F]">Signature Kitchen</span>
            </div>

            <h1
              ref={headlineRef}
              className="mt-4 font-hero font-normal text-[clamp(3.6rem,7.1vw,6.25rem)] leading-[0.95] tracking-[0.01em] uppercase text-[#171717] dark:text-white"
            >
              <span className="hero-line block">CRAVINGS</span>
              <span className="hero-line block">DESERVE</span>
              <span className="hero-line block bg-gradient-to-r from-[#E51B16] via-[#F26722] to-[#FF671F] dark:from-[#FF671F] dark:via-[#FF8C3B] dark:to-[#EBCB8B] bg-clip-text text-transparent dark:drop-shadow-[0_0_28px_rgba(255,103,31,0.34)]">
                THE BEST.
              </span>
            </h1>

            <p
              ref={subheadRef}
              className="mt-6 max-w-xl font-sans text-base sm:text-lg leading-relaxed text-[#686868] dark:text-white/78 font-normal"
            >
              <span className="font-highlight font-semibold text-[#171717] dark:text-white">
                {FIVE_FAST_FOOD_CONFIG.tagline}
              </span>{' '}
              Crafted fresh to order with towering crispy zinger burgers, char-seared kabab
              parathas, wraps, and molten loaded fries.
            </p>

            {/* Primary & Secondary Magnetic Liquid-Glass CTAs */}
            <div ref={ctaRef} className="mt-9 flex flex-wrap items-center gap-4">
              <MagneticButton
                onClick={onExploreMenu}
                className="gap-3 rounded-2xl bg-gradient-to-r from-[#681B20] via-[#F26722] to-[#F26722] dark:from-[#681B20] dark:via-[#FF671F] dark:to-[#EBCB8B] px-7 py-4 text-xs sm:text-sm font-bold tracking-[0.11em] text-white shadow-[0_18px_40px_-10px_rgba(242,103,34,0.42)] dark:shadow-[0_18px_40px_-10px_rgba(255,103,31,0.52)] hover:brightness-110 transition-all"
              >
                <span>EXPLORE MENU</span>
                <ArrowRight className="w-4 h-4" />
              </MagneticButton>

              <MagneticButton
                onClick={onOrderNow}
                className="gap-2.5 rounded-2xl liquid-glass shimmer-border px-7 py-4 text-xs sm:text-sm font-bold tracking-[0.11em] text-[#171717] hover:text-[#F26722] dark:text-[#EBCB8B] dark:hover:text-white transition-colors"
              >
                <span>ORDER NOW</span>
              </MagneticButton>
            </div>

            {/* Premium Glass Summary Cards */}
            <div
              ref={glassCardsRef}
              className="mt-10 grid grid-cols-1 sm:grid-cols-2 gap-4 w-full max-w-xl"
            >
              <div className="liquid-glass-subtle rounded-2xl px-5 py-4 flex items-center gap-3.5">
                <div className="w-10 h-10 rounded-xl bg-[#FFF1E4] dark:bg-[#681B20]/45 border border-[#F5E7D2] dark:border-[#FF671F]/40 flex items-center justify-center text-[#F26722] dark:text-[#EBCB8B] shrink-0">
                  <Flame className="w-4 h-4" />
                </div>
                <div className="min-w-0">
                  <div className="font-highlight text-sm font-bold text-[#171717] dark:text-white tabular-nums">
                    Combos from Rs. 500
                  </div>
                  <div className="text-xs text-[#686868] dark:text-white/65 truncate">
                    Burgers, Parathas, Wraps & Fries
                  </div>
                </div>
              </div>

              <div className="liquid-glass-subtle rounded-2xl px-5 py-4 flex items-center gap-3.5">
                <div className="w-10 h-10 rounded-xl bg-[#FFF1E4] dark:bg-[#29130F] border border-[#F5E7D2] dark:border-[#EBCB8B]/30 flex items-center justify-center text-[#681B20] dark:text-[#EBCB8B] shrink-0">
                  <UtensilsCrossed className="w-4 h-4" />
                </div>
                <div className="min-w-0">
                  <div className="font-highlight text-sm font-bold text-[#171717] dark:text-white truncate">
                    9 Signature Selections
                  </div>
                  <div className="text-xs text-[#686868] dark:text-white/65 truncate">
                    Solo Meals & Group Sharing Packs
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Right Anti-Gravity 3D Food Stage */}
          <div className="lg:col-span-6 relative">
            <div
              ref={foodStageRef}
              style={{
                transform: `perspective(1200px) rotateY(${(mouseTilt.x * 0.28).toFixed(2)}deg) rotateX(${(-mouseTilt.y * 0.28).toFixed(2)}deg)`,
                transition: 'transform 220ms cubic-bezier(0.16, 1, 0.3, 1)',
              }}
              className="relative mx-auto max-w-2xl"
            >
              {/* Warm ambient aura behind hero food */}
              <div
                aria-hidden="true"
                className="absolute -inset-6 rounded-[36px] blur-3xl opacity-65"
                style={{
                  background: isDark
                    ? 'radial-gradient(circle at 55% 45%, rgba(255, 103, 31, 0.32), rgba(104, 27, 32, 0.24) 44%, rgba(235, 203, 139, 0.14) 68%, transparent 82%)'
                    : 'radial-gradient(circle at 55% 45%, rgba(242, 103, 34, 0.22), rgba(245, 231, 210, 0.72) 50%, transparent 82%)',
                }}
              />

              {/* Main Anti-Gravity Food Frame */}
              <div className="relative rounded-[28px] shimmer-border overflow-hidden bg-[#15100F] shadow-[0_30px_80px_-20px_rgba(104,27,32,0.25)] dark:shadow-[0_34px_90px_-18px_rgba(0,0,0,0.95)]">
                <div className="animate-antigravity">
                  <SmartImage
                    src={ASSETS.heroBurger}
                    alt="Jumbo Bites Restaurant signature stacked burger under warm fiery studio lighting"
                    loading="eager"
                    className="w-full aspect-[16/11] sm:aspect-[16/10] object-cover scale-[1.03]"
                  />
                </div>
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#080808]/85 via-transparent to-[#29130F]/20"
                />

                {/* Bottom Frosted Glass Caption Inside Showcase */}
                <div className="absolute bottom-4 left-4 right-4 sm:bottom-5 sm:left-5 sm:right-5 liquid-glass rounded-2xl px-4 py-3 sm:px-5 sm:py-3.5 flex items-center justify-between gap-4">
                  <div className="min-w-0">
                    <div className="flex items-center gap-1.5 font-highlight text-[11px] font-bold uppercase tracking-[0.18em] text-[#F26722] dark:text-[#FF671F]">
                      <Sparkles className="w-3 h-3 shrink-0" />
                      <span>House Flagship</span>
                    </div>
                    <div className="font-display uppercase tracking-[0.02em] text-base sm:text-lg font-normal text-[#171717] dark:text-white truncate">
                      Jumbo Special Burger + Fries + Drink
                    </div>
                  </div>
                  <div className="text-right shrink-0">
                    <div className="text-[11px] font-highlight uppercase tracking-wider text-[#686868] dark:text-white/60">
                      Complete Meal
                    </div>
                    <div className="text-sm sm:text-base font-highlight font-bold text-[#F26722] dark:text-[#FF671F] tabular-nums">
                      Rs. 600
                    </div>
                  </div>
                </div>
              </div>

              {/* Floating Anti-Gravity Satellite Visual 1 */}
              <div
                style={{
                  transform: `translate3d(${(-mouseTilt.x * 0.72).toFixed(1)}px, ${(-mouseTilt.y * 0.72).toFixed(1)}px, 0)`,
                  transition: 'transform 260ms cubic-bezier(0.16, 1, 0.3, 1)',
                }}
                className="hidden sm:block absolute -top-6 -right-4 lg:-right-6 w-40 lg:w-44 rounded-2xl liquid-glass p-2 shadow-2xl animate-antigravity-slow"
              >
                <div className="overflow-hidden rounded-xl aspect-[4/3]">
                  <SmartImage
                    src={ASSETS.loadedFries}
                    alt="2 Loaded Fries tray drenched in cheddar sauce"
                    loading="eager"
                    className="w-full h-full object-cover"
                  />
                </div>
                <div className="mt-2 px-1 flex items-center justify-between text-[11px] gap-2">
                  <span className="text-[#171717] dark:text-white/90 font-semibold truncate">
                    2 Loaded Fries
                  </span>
                  <span className="text-[#F26722] dark:text-[#EBCB8B] font-mono font-bold shrink-0">
                    Rs. 999
                  </span>
                </div>
              </div>

              {/* Floating Anti-Gravity Satellite Visual 2 */}
              <div
                style={{
                  transform: `translate3d(${(mouseTilt.x * 0.58).toFixed(1)}px, ${(mouseTilt.y * 0.58).toFixed(1)}px, 0)`,
                  transition: 'transform 260ms cubic-bezier(0.16, 1, 0.3, 1)',
                }}
                className="hidden md:block absolute -bottom-7 -left-6 w-44 rounded-2xl liquid-glass p-2 shadow-2xl"
              >
                <div className="overflow-hidden rounded-xl aspect-[4/3]">
                  <SmartImage
                    src={ASSETS.zingerWrap}
                    alt="2 Crispy Zinger Wraps toasted to order"
                    loading="eager"
                    className="w-full h-full object-cover"
                  />
                </div>
                <div className="mt-2 px-1 flex items-center justify-between text-[11px] gap-2">
                  <span className="text-[#171717] dark:text-white/90 font-semibold truncate">
                    2 Zinger Wraps
                  </span>
                  <span className="text-[#F26722] dark:text-[#EBCB8B] font-mono font-bold shrink-0">
                    Rs. 999
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
