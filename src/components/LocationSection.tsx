import {useCallback, useEffect, useState} from 'react';
import {
  APIProvider,
  AdvancedMarker,
  APILoadingStatus,
  InfoWindow,
  Map as GoogleMap,
  Pin,
  useAdvancedMarkerRef,
  useApiLoadingStatus,
  useMapsLibrary,
} from '@vis.gl/react-google-maps';
import {Clock, MapPin, MessageCircle, Navigation, Phone} from 'lucide-react';
import {FIVE_FAST_FOOD_CONFIG} from '../data/restaurantConfig';
import {useTheme} from '../hooks/useTheme';
import {AnimatedHeading} from './AnimatedHeading';
import {MagneticButton} from './MagneticButton';

interface ResolvedPlaceData {
  location: {lat: number; lng: number};
  displayName: string;
  formattedAddress: string;
  googleMapsURI?: string;
}

interface LocationSectionProps {
  onOpenCart: () => void;
}

function InteractiveRestaurantMap({
  searchQuery,
  fallbackAddress,
  isDark,
}: {
  searchQuery: string;
  fallbackAddress: string;
  isDark: boolean;
}) {
  const status = useApiLoadingStatus();
  const placesLib = useMapsLibrary('places');
  const [placeData, setPlaceData] = useState<ResolvedPlaceData | null>(null);
  const [mapError, setMapError] = useState<string | null>(null);
  const [infoOpen, setInfoOpen] = useState(true);
  const [markerRef, marker] = useAdvancedMarkerRef();

  useEffect(() => {
    if (status === APILoadingStatus.FAILED || status === APILoadingStatus.AUTH_FAILURE) {
      setMapError('Unable to load interactive Google Map.');
      if (status === APILoadingStatus.AUTH_FAILURE) {
        window.dispatchEvent(new CustomEvent('gmp-quota-exceeded'));
      }
    }
  }, [status]);

  useEffect(() => {
    if (!placesLib) return;

    let cancelled = false;

    async function resolveLocation() {
      try {
        const result = await placesLib!.Place.searchByText({
          textQuery: searchQuery,
          fields: ['displayName', 'formattedAddress', 'location', 'googleMapsURI'],
          maxResultCount: 1,
        });

        const matched = result?.places?.[0];

        if (!cancelled && matched?.location) {
          setPlaceData({
            location: {
              lat: matched.location.lat(),
              lng: matched.location.lng(),
            },
            displayName: matched.displayName || FIVE_FAST_FOOD_CONFIG.name,
            formattedAddress: matched.formattedAddress || fallbackAddress,
            googleMapsURI: matched.googleMapsURI,
          });
        } else if (!cancelled) {
          setMapError('Location coordinates could not be resolved.');
        }
      } catch (err: unknown) {
        const msg = err instanceof Error ? err.message : String(err);
        if (
          msg.includes('RESOURCE_EXHAUSTED') ||
          msg.includes('OVER_QUERY_LIMIT') ||
          msg.includes('429')
        ) {
          window.dispatchEvent(new CustomEvent('gmp-quota-exceeded'));
        }
        if (!cancelled) {
          setMapError('Unable to load map location data.');
        }
      }
    }

    void resolveLocation();

    return () => {
      cancelled = true;
    };
  }, [placesLib, searchQuery, fallbackAddress]);

  const handleCloseInfo = useCallback(() => setInfoOpen(false), []);

  if (mapError || !placeData) {
    return (
      <div className="w-full h-[400px] sm:h-[460px] flex flex-col items-center justify-center p-8 text-center bg-[#FFF9F3] dark:bg-[#15100F] theme-transition">
        <div className="w-12 h-12 rounded-2xl bg-[#FFF1E4] dark:bg-[#29130F] border border-[#F5E7D2] dark:border-[#EBCB8B]/30 flex items-center justify-center text-[#F26722] dark:text-[#EBCB8B]">
          <MapPin className="w-5 h-5" />
        </div>
        <h3 className="mt-4 font-display uppercase tracking-[0.03em] text-xl font-normal text-[#171717] dark:text-white">
          {FIVE_FAST_FOOD_CONFIG.name}
        </h3>
        <p className="mt-1.5 text-sm text-[#686868] dark:text-white/70 max-w-sm">
          {mapError || 'Resolving configured branch location...'}
        </p>
      </div>
    );
  }

  return (
    <div className="w-full h-[400px] sm:h-[460px]">
      <GoogleMap
        defaultCenter={placeData.location}
        defaultZoom={16}
        mapId="DEMO_MAP_ID"
        gestureHandling="cooperative"
        colorScheme={isDark ? 'DARK' : 'LIGHT'}
        internalUsageAttributionIds={['gmp_mcp_codeassist_v1_aistudio']}
        style={{width: '100%', height: '100%'}}
      >
        <AdvancedMarker
          ref={markerRef}
          position={placeData.location}
          onClick={() => setInfoOpen(true)}
          title={placeData.displayName}
        >
          <Pin
            background={isDark ? '#FF671F' : '#F26722'}
            borderColor={isDark ? '#EBCB8B' : '#FFFFFF'}
            glyphColor={isDark ? '#080808' : '#FFFFFF'}
            scale={1.2}
          />
        </AdvancedMarker>

        {infoOpen && marker && (
          <InfoWindow anchor={marker} maxWidth={260} onCloseClick={handleCloseInfo}>
            <div className="p-1 text-[#171717]">
              <div className="font-bold text-sm">{FIVE_FAST_FOOD_CONFIG.name}</div>
              <div className="text-xs text-[#686868] mt-0.5">
                {placeData.formattedAddress}
              </div>
              {placeData.googleMapsURI && (
                <a
                  href={placeData.googleMapsURI}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 text-xs font-bold text-[#681B20] underline mt-2"
                >
                  <span>Open Directions</span>
                </a>
              )}
            </div>
          </InfoWindow>
        )}
      </GoogleMap>
    </div>
  );
}

export function LocationSection({onOpenCart}: LocationSectionProps) {
  const {isDark} = useTheme();
  const apiKey = import.meta.env.VITE_GOOGLE_MAPS_API_KEY as string | undefined;
  const hasConfiguredMap = Boolean(apiKey && FIVE_FAST_FOOD_CONFIG.mapSearchQuery);

  return (
    <section
      id="contact"
      className="relative py-24 sm:py-32 bg-gradient-to-b from-[#FFFFFF] via-[#FFF9F3] to-[#FFFFFF] dark:from-[#080808] dark:via-[#15100F] dark:to-[#080808] overflow-hidden theme-transition"
    >
      <div className="max-w-7xl mx-auto px-5 sm:px-8">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
          <div>
            <div className="flex flex-wrap items-center gap-2 font-display text-sm font-normal tracking-[0.12em] uppercase text-[#F26722] dark:text-[#FF671F]">
              <span>Location & Contact</span>
              <span aria-hidden="true" className="text-[#686868]/45 dark:text-white/40">
                ·
              </span>
              <span className="text-[#681B20] dark:text-[#EBCB8B]">
                {FIVE_FAST_FOOD_CONFIG.name}
              </span>
            </div>
            <AnimatedHeading
              text="VISIT OR ORDER DIRECT"
              highlightWords={['ORDER', 'DIRECT']}
              className="mt-3 text-[clamp(2.35rem,4.3vw,3.9rem)]"
            />
          </div>

          <MagneticButton
            onClick={onOpenCart}
            className="gap-2.5 rounded-2xl bg-gradient-to-r from-[#681B20] via-[#F26722] to-[#F26722] dark:from-[#681B20] dark:via-[#FF671F] dark:to-[#EBCB8B] px-6 py-3.5 text-xs sm:text-sm font-extrabold tracking-wider text-white shadow-[0_14px_34px_-8px_rgba(242,103,34,0.42)] dark:shadow-[0_14px_34px_-8px_rgba(255,103,31,0.5)] hover:brightness-110 transition-all"
          >
            <MessageCircle className="w-4 h-4" />
            <span>ORDER ON WHATSAPP</span>
          </MagneticButton>
        </div>

        <div className="mt-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          {/* Interactive Google Maps Container or Dual-Theme Maps Placeholder */}
          <div className="lg:col-span-7 rounded-[28px] shimmer-border overflow-hidden bg-[#FFF9F3] dark:bg-[#15100F] shadow-[0_24px_60px_-20px_rgba(104,27,32,0.16)] dark:shadow-[0_28px_70px_-20px_rgba(0,0,0,0.92)] theme-transition">
            {hasConfiguredMap ? (
              <APIProvider
                apiKey={apiKey!}
                libraries={['places', 'marker']}
                language="en"
              >
                <InteractiveRestaurantMap
                  searchQuery={FIVE_FAST_FOOD_CONFIG.mapSearchQuery!}
                  fallbackAddress={
                    FIVE_FAST_FOOD_CONFIG.address || FIVE_FAST_FOOD_CONFIG.name
                  }
                  isDark={isDark}
                />
              </APIProvider>
            ) : (
              <div className="relative w-full h-[400px] sm:h-[460px] flex flex-col items-center justify-center p-8 text-center overflow-hidden bg-gradient-to-br from-[#FFF9F3] via-[#FFF1E4] to-[#FFFFFF] dark:from-[#29130F] dark:via-[#15100F] dark:to-[#080808] theme-transition">
                {/* Architectural Grid Lines */}
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 opacity-35 dark:opacity-20"
                  style={{
                    backgroundImage: isDark
                      ? 'linear-gradient(to right, rgba(235, 203, 139, 0.14) 1px, transparent 1px), linear-gradient(to bottom, rgba(235, 203, 139, 0.14) 1px, transparent 1px)'
                      : 'linear-gradient(to right, rgba(104, 27, 32, 0.08) 1px, transparent 1px), linear-gradient(to bottom, rgba(104, 27, 32, 0.08) 1px, transparent 1px)',
                    backgroundSize: '44px 44px',
                  }}
                />
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute w-72 h-72 rounded-full blur-[110px] opacity-35"
                  style={{
                    background: isDark
                      ? 'radial-gradient(circle, rgba(255, 103, 31, 0.55), transparent 70%)'
                      : 'radial-gradient(circle, rgba(242, 103, 34, 0.22), transparent 70%)',
                  }}
                />

                <div className="relative z-10 flex flex-col items-center max-w-md">
                  <div className="w-16 h-16 rounded-2xl liquid-glass shimmer-border flex items-center justify-center text-[#F26722] dark:text-[#EBCB8B] shadow-2xl">
                    <MapPin className="w-7 h-7" />
                  </div>

                  <span className="mt-5 font-display text-sm font-normal uppercase tracking-[0.14em] text-[#681B20] dark:text-[#EBCB8B]">
                    Google Maps Integration Ready
                  </span>

                  <h3 className="mt-2 font-display uppercase tracking-[0.03em] text-2xl sm:text-3xl font-normal text-[#171717] dark:text-white">
                    {FIVE_FAST_FOOD_CONFIG.name} Location Pin
                  </h3>

                  <p className="mt-2.5 text-sm leading-relaxed text-[#686868] dark:text-white/70">
                    {FIVE_FAST_FOOD_CONFIG.address ||
                      'Branch street address and live Google Maps coordinates are ready to be configured in src/data/restaurantConfig.ts once your storefront pin is finalized.'}
                  </p>

                  <div className="mt-6 inline-flex items-center gap-2 rounded-xl liquid-glass-subtle px-4 py-2.5 text-xs font-semibold text-[#681B20] dark:text-[#EBCB8B]">
                    <Navigation className="w-3.5 h-3.5" />
                    <span>Set mapSearchQuery in restaurantConfig.ts to activate live map</span>
                  </div>
                </div>
              </div>
            )}
          </div>

          {/* Right Contact & Configurable Info Panel */}
          <div className="lg:col-span-5 liquid-glass shimmer-border rounded-[28px] p-7 sm:p-9 flex flex-col justify-between gap-8">
            <div className="space-y-7">
              <div>
                <div className="flex items-center gap-2.5 font-display text-sm font-normal uppercase tracking-[0.1em] text-[#681B20] dark:text-[#EBCB8B]">
                  <MapPin className="w-4 h-4 text-[#F26722] dark:text-[#FF671F]" />
                  <span>Storefront Address</span>
                </div>
                <p className="mt-2.5 font-display uppercase tracking-[0.02em] text-xl font-normal text-[#171717] dark:text-white leading-snug">
                  {FIVE_FAST_FOOD_CONFIG.name}
                </p>
                <p className="mt-1 text-sm text-[#686868] dark:text-white/75 leading-relaxed">
                  {FIVE_FAST_FOOD_CONFIG.address ||
                    'Configurable storefront address — add your street address in restaurantConfig.ts.'}
                </p>
              </div>

              <div className="pt-6 border-t border-[#F5E7D2] dark:border-white/12">
                <div className="flex items-center gap-2.5 font-display text-sm font-normal uppercase tracking-[0.1em] text-[#681B20] dark:text-[#EBCB8B]">
                  <Clock className="w-4 h-4 text-[#F26722] dark:text-[#FF671F]" />
                  <span>Opening Hours</span>
                </div>
                <p className="mt-2 text-sm text-[#686868] dark:text-white/75">
                  {FIVE_FAST_FOOD_CONFIG.openingHours ||
                    'Configurable service hours — add opening & closing schedule in restaurantConfig.ts.'}
                </p>
              </div>

              <div className="pt-6 border-t border-[#F5E7D2] dark:border-white/12">
                <div className="flex items-center gap-2.5 font-display text-sm font-normal uppercase tracking-[0.1em] text-[#681B20] dark:text-[#EBCB8B]">
                  <Phone className="w-4 h-4 text-[#F26722] dark:text-[#FF671F]" />
                  <span>Phone & Inquiries</span>
                </div>
                <p className="mt-2 text-sm text-[#686868] dark:text-white/75">
                  {FIVE_FAST_FOOD_CONFIG.phoneDisplay ||
                    'Configurable phone line — add your verified contact number in restaurantConfig.ts.'}
                </p>
              </div>

              <div className="pt-6 border-t border-[#F5E7D2] dark:border-white/12">
                <div className="flex items-center gap-2.5 font-display text-sm font-normal uppercase tracking-[0.1em] text-[#681B20] dark:text-[#EBCB8B]">
                  <MessageCircle className="w-4 h-4 text-[#F26722] dark:text-[#FF671F]" />
                  <span>WhatsApp Ordering</span>
                </div>
                <p className="mt-2 text-sm text-[#686868] dark:text-white/75">
                  {FIVE_FAST_FOOD_CONFIG.whatsappNumber
                    ? `WhatsApp Order Line: +${FIVE_FAST_FOOD_CONFIG.whatsappNumber}`
                    : 'WhatsApp number placeholder ready — set whatsappNumber in restaurantConfig.ts or preview your formatted order in the cart.'}
                </p>
              </div>
            </div>

            <div className="pt-2">
              <MagneticButton
                onClick={onOpenCart}
                className="w-full gap-2.5 rounded-2xl bg-gradient-to-r from-[#681B20] via-[#F26722] to-[#F26722] dark:from-[#681B20] dark:via-[#FF671F] dark:to-[#EBCB8B] text-white px-6 py-4 text-sm font-extrabold shadow-[0_14px_34px_-10px_rgba(242,103,34,0.45)] hover:brightness-110 transition-all"
              >
                <MessageCircle className="w-4 h-4" />
                <span>OPEN ORDER & WHATSAPP CHECKOUT</span>
              </MagneticButton>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
