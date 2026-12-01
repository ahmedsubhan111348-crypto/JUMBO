import {MapPin, MessageCircle} from 'lucide-react';
import {FIVE_FAST_FOOD_CONFIG, MENU_CATEGORIES} from '../data/restaurantConfig';
import {useTheme} from '../hooks/useTheme';
import {NAV_SECTIONS} from './Navbar';
import {MagneticButton} from './MagneticButton';

interface FooterProps {
  onOpenCart: () => void;
}

export function Footer({onOpenCart}: FooterProps) {
  const {isDark} = useTheme();

  const scrollTo = (id: string) => {
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({behavior: 'smooth', block: 'start'});
  };

  return (
    <footer className="relative bg-[#FFF9F3] dark:bg-[#080808] border-t border-[#F5E7D2] dark:border-[#EBCB8B]/18 overflow-hidden theme-transition">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-0 left-1/2 -translate-x-1/2 w-[640px] h-[180px] blur-[125px] opacity-30"
        style={{
          background: isDark
            ? 'radial-gradient(circle, rgba(255, 103, 31, 0.34), rgba(104, 27, 32, 0.28) 60%, transparent 80%)'
            : 'radial-gradient(circle, rgba(242, 103, 34, 0.16), rgba(245, 231, 210, 0.8) 60%, transparent 80%)',
        }}
      />

      <div className="relative z-10 max-w-7xl mx-auto px-5 sm:px-8 pt-16 pb-10">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 pb-12 border-b border-[#F5E7D2] dark:border-white/12">
          {/* Brand Column */}
          <div className="lg:col-span-4 space-y-4">
            <a
              href="#home"
              onClick={(e) => {
                e.preventDefault();
                scrollTo('home');
              }}
              className="font-hero text-3xl sm:text-4xl tracking-[0.08em] text-[#171717] dark:text-white inline-block"
            >
              {FIVE_FAST_FOOD_CONFIG.name}
            </a>
            <p className="font-sans text-sm leading-relaxed text-[#686868] dark:text-white/70 max-w-sm">
              {FIVE_FAST_FOOD_CONFIG.tagline} Crafted burgers, kabab parathas, zinger wraps, and
              loaded fries ready for effortless WhatsApp ordering.
            </p>
            <div className="pt-2">
              <MagneticButton
                onClick={onOpenCart}
                className="gap-2 rounded-xl bg-gradient-to-r from-[#681B20] via-[#F26722] to-[#F26722] dark:from-[#681B20] dark:via-[#FF671F] dark:to-[#EBCB8B] px-5 py-2.5 text-xs font-bold text-white shadow-[0_10px_24px_-6px_rgba(242,103,34,0.4)]"
              >
                <MessageCircle className="w-3.5 h-3.5" />
                <span>ORDER ON WHATSAPP</span>
              </MagneticButton>
            </div>
          </div>

          {/* Quick Navigation */}
          <div className="lg:col-span-2">
            <h3 className="font-display text-sm uppercase tracking-[0.12em] text-[#681B20] dark:text-[#EBCB8B] font-normal">
              Navigation
            </h3>
            <ul className="mt-4 space-y-2.5">
              {NAV_SECTIONS.map((sec) => (
                <li key={sec.id}>
                  <a
                    href={`#${sec.id}`}
                    onClick={(e) => {
                      e.preventDefault();
                      scrollTo(sec.id);
                    }}
                    className="font-highlight text-sm font-medium text-[#686868] hover:text-[#171717] dark:text-white/70 dark:hover:text-white transition-colors"
                  >
                    {sec.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Menu Categories */}
          <div className="lg:col-span-3">
            <h3 className="font-display text-sm uppercase tracking-[0.12em] text-[#681B20] dark:text-[#EBCB8B] font-normal">
              Our Menu
            </h3>
            <ul className="mt-4 space-y-2.5">
              {MENU_CATEGORIES.filter((c) => c.id !== 'all').map((cat) => (
                <li key={cat.id}>
                  <a
                    href="#menu"
                    onClick={(e) => {
                      e.preventDefault();
                      scrollTo('menu');
                    }}
                    className="font-highlight text-sm font-medium text-[#686868] hover:text-[#171717] dark:text-white/70 dark:hover:text-white transition-colors"
                  >
                    {cat.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Configurable Contact & Socials */}
          <div className="lg:col-span-3 space-y-4">
            <h3 className="font-display text-sm uppercase tracking-[0.12em] text-[#681B20] dark:text-[#EBCB8B] font-normal">
              Location & Channels
            </h3>
            <div className="flex items-start gap-2.5 text-sm text-[#686868] dark:text-white/75">
              <MapPin className="w-4 h-4 text-[#F26722] dark:text-[#FF671F] shrink-0 mt-0.5" />
              <span>
                {FIVE_FAST_FOOD_CONFIG.address ||
                  'Branch address configurable in restaurantConfig.ts'}
              </span>
            </div>

            {FIVE_FAST_FOOD_CONFIG.socialProfiles.instagramUrl ||
            FIVE_FAST_FOOD_CONFIG.socialProfiles.facebookUrl ? (
              <div className="flex items-center gap-4 pt-1">
                {FIVE_FAST_FOOD_CONFIG.socialProfiles.instagramUrl && (
                  <a
                    href={FIVE_FAST_FOOD_CONFIG.socialProfiles.instagramUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-xs text-[#686868] hover:text-[#F26722] dark:text-white/75 dark:hover:text-[#EBCB8B]"
                  >
                    Instagram
                  </a>
                )}
                {FIVE_FAST_FOOD_CONFIG.socialProfiles.facebookUrl && (
                  <a
                    href={FIVE_FAST_FOOD_CONFIG.socialProfiles.facebookUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-xs text-[#686868] hover:text-[#F26722] dark:text-white/75 dark:hover:text-[#EBCB8B]"
                  >
                    Facebook
                  </a>
                )}
              </div>
            ) : (
              <p className="text-xs text-[#686868]/75 dark:text-white/45">
                Social links & WhatsApp number configurable in restaurantConfig.ts
              </p>
            )}
          </div>
        </div>

        {/* Bottom Copyright */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-[#686868] dark:text-white/50">
          <span>
            © {new Date().getFullYear()} {FIVE_FAST_FOOD_CONFIG.name}. All rights reserved.
          </span>
          <span>{FIVE_FAST_FOOD_CONFIG.tagline}</span>
        </div>
      </div>
    </footer>
  );
}
