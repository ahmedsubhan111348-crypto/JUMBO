import {FormEvent, useEffect, useState} from 'react';
import {AnimatePresence, motion} from 'motion/react';
import {
  Check,
  Copy,
  MessageCircle,
  Minus,
  Plus,
  ShoppingBag,
  Trash2,
  X,
} from 'lucide-react';
import {FIVE_FAST_FOOD_CONFIG} from '../data/restaurantConfig';
import {CartItem, FulfillmentType} from '../types/restaurant';
import {MagneticButton} from './MagneticButton';
import {SmartImage} from './SmartImage';

interface CartDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  cart: CartItem[];
  onUpdateQuantity: (itemId: string, delta: number) => void;
  onRemoveItem: (itemId: string) => void;
  onClearCart: () => void;
  onBrowseMenu: () => void;
}

export function CartDrawer({
  isOpen,
  onClose,
  cart,
  onUpdateQuantity,
  onRemoveItem,
  onClearCart,
  onBrowseMenu,
}: CartDrawerProps) {
  const [customerName, setCustomerName] = useState('');
  const [fulfillment, setFulfillment] = useState<FulfillmentType>('delivery');
  const [address, setAddress] = useState('');
  const [notes, setNotes] = useState('');
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [copied, setCopied] = useState(false);
  const [orderSubmitted, setOrderSubmitted] = useState(false);

  const subtotal = cart.reduce(
    (sum, entry) => sum + entry.item.price * entry.quantity,
    0
  );

  useEffect(() => {
    if (!isOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [isOpen, onClose]);

  const buildOrderMessage = () => {
    const lines = [
      `*New Order — ${FIVE_FAST_FOOD_CONFIG.name}*`,
      '',
      `*Customer:* ${customerName.trim()}`,
      `*Order Type:* ${fulfillment === 'delivery' ? 'Delivery' : 'Pickup'}`,
    ];

    if (fulfillment === 'delivery') {
      lines.push(`*Delivery Address:* ${address.trim()}`);
    } else if (FIVE_FAST_FOOD_CONFIG.address) {
      lines.push(`*Pickup Location:* ${FIVE_FAST_FOOD_CONFIG.address}`);
    } else {
      lines.push(`*Pickup Location:* ${FIVE_FAST_FOOD_CONFIG.name} Counter`);
    }

    lines.push('', '*Order Items:*');
    cart.forEach((entry, idx) => {
      const lineTotal = entry.item.price * entry.quantity;
      lines.push(
        `${idx + 1}. ${entry.item.name} × ${entry.quantity} — ${FIVE_FAST_FOOD_CONFIG.currency} ${entry.item.price.toLocaleString()} each (Subtotal: ${FIVE_FAST_FOOD_CONFIG.currency} ${lineTotal.toLocaleString()})`
      );
    });

    lines.push(
      '',
      `*Total Amount:* ${FIVE_FAST_FOOD_CONFIG.currency} ${subtotal.toLocaleString()}`
    );

    if (notes.trim()) {
      lines.push(`*Notes:* ${notes.trim()}`);
    }

    return lines.join('\n');
  };

  const validateForm = (): boolean => {
    if (cart.length === 0) {
      setErrorMsg('Please add at least one item to your order.');
      return false;
    }
    if (!customerName.trim()) {
      setErrorMsg('Please enter your name to place the order.');
      return false;
    }
    if (fulfillment === 'delivery' && !address.trim()) {
      setErrorMsg('Please provide your delivery address.');
      return false;
    }
    setErrorMsg(null);
    return true;
  };

  const handleCheckout = (e: FormEvent) => {
    e.preventDefault();
    if (!validateForm()) return;

    const message = buildOrderMessage();
    const cleanedNumber = FIVE_FAST_FOOD_CONFIG.whatsappNumber.replace(/\D/g, '');
    const waUrl = cleanedNumber
      ? `https://wa.me/${cleanedNumber}?text=${encodeURIComponent(message)}`
      : `https://wa.me/?text=${encodeURIComponent(message)}`;

    setOrderSubmitted(true);
    const link = document.createElement('a');
    link.href = waUrl;
    link.target = '_blank';
    link.rel = 'noopener noreferrer';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  const handleCopySummary = async () => {
    if (!validateForm()) return;
    try {
      await navigator.clipboard.writeText(buildOrderMessage());
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1800);
    } catch {
      setErrorMsg('Could not copy automatically. Please use the WhatsApp button.');
    }
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-50 flex justify-end">
          {/* Backdrop */}
          <motion.div
            initial={{opacity: 0}}
            animate={{opacity: 1}}
            exit={{opacity: 0}}
            transition={{duration: 0.25}}
            onClick={onClose}
            className="fixed inset-0 bg-[#171717]/40 dark:bg-[#080808]/82 backdrop-blur-md"
          />

          {/* Sliding Liquid Glass Drawer */}
          <motion.aside
            initial={{x: '100%'}}
            animate={{x: 0}}
            exit={{x: '100%'}}
            transition={{duration: 0.35, ease: [0.16, 1, 0.3, 1]}}
            role="dialog"
            aria-modal="true"
            aria-label="Order Cart and WhatsApp Checkout"
            className="relative z-10 w-full max-w-md h-full liquid-glass-nav border-l border-[#F5E7D2] dark:border-[#EBCB8B]/25 flex flex-col"
          >
            {/* Header */}
            <div className="px-6 py-5 border-b border-[#F5E7D2] dark:border-white/12 flex items-center justify-between gap-4">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-[#FFF1E4] dark:bg-[#681B20]/45 border border-[#F5E7D2] dark:border-[#EBCB8B]/35 flex items-center justify-center text-[#F26722] dark:text-[#EBCB8B]">
                  <ShoppingBag className="w-4 h-4" />
                </div>
                <div>
                  <h2 className="font-display uppercase tracking-[0.03em] text-xl font-normal text-[#171717] dark:text-white">
                    Your Order
                  </h2>
                  <p className="font-display uppercase tracking-[0.08em] text-xs font-normal text-[#681B20] dark:text-[#EBCB8B]">
                    {FIVE_FAST_FOOD_CONFIG.name}
                  </p>
                </div>
              </div>

              <button
                type="button"
                onClick={onClose}
                aria-label="Close order drawer"
                className="w-10 h-10 rounded-xl liquid-glass-subtle flex items-center justify-center text-[#686868] hover:text-[#171717] dark:text-white/80 dark:hover:text-white cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F26722] dark:focus-visible:ring-[#EBCB8B]"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Scrollable Body */}
            <div className="flex-1 overflow-y-auto px-6 py-5 space-y-6">
              {cart.length === 0 ? (
                <div className="h-full min-h-[280px] flex flex-col items-center justify-center text-center px-4">
                  <div className="w-14 h-14 rounded-2xl liquid-glass-subtle flex items-center justify-center text-[#F26722] dark:text-[#EBCB8B]">
                    <ShoppingBag className="w-6 h-6" />
                  </div>
                  <h3 className="mt-4 font-display uppercase tracking-[0.03em] text-xl font-normal text-[#171717] dark:text-white">
                    Your bag is empty
                  </h3>
                  <p className="mt-1.5 text-sm text-[#686868] dark:text-white/65 max-w-xs">
                    Add zinger combos, kabab parathas, wraps, or loaded fries to build your Jumbo
                    Bites Restaurant order.
                  </p>
                  <MagneticButton
                    onClick={() => {
                      onClose();
                      onBrowseMenu();
                    }}
                    className="mt-6 rounded-xl bg-gradient-to-r from-[#681B20] via-[#F26722] to-[#F26722] dark:from-[#681B20] dark:via-[#FF671F] dark:to-[#EBCB8B] px-5 py-2.5 text-xs font-bold text-white"
                  >
                    Explore Our Menu
                  </MagneticButton>
                </div>
              ) : (
                <>
                  {/* Item List */}
                  <div className="space-y-3.5">
                    {cart.map(({item, quantity}) => (
                      <div
                        key={item.id}
                        className="rounded-2xl liquid-glass-subtle p-3.5 flex items-center gap-3.5"
                      >
                        <div className="w-16 h-16 rounded-xl overflow-hidden bg-[#15100F] shrink-0">
                          <SmartImage
                            src={item.image}
                            alt={item.name}
                            className="w-full h-full object-cover"
                          />
                        </div>

                        <div className="flex-1 min-w-0">
                          <h3 className="font-display uppercase tracking-[0.02em] text-base font-normal text-[#171717] dark:text-white truncate">
                            {item.name}
                          </h3>
                          <div className="mt-0.5 text-sm text-[#F26722] dark:text-[#FF671F] font-highlight font-bold tabular-nums">
                            {FIVE_FAST_FOOD_CONFIG.currency}{' '}
                            {item.price.toLocaleString()}
                          </div>

                          <div className="mt-2.5 flex items-center justify-between gap-2">
                            <div className="inline-flex items-center rounded-xl bg-[#FFF9F3] dark:bg-[#080808]/85 border border-[#F5E7D2] dark:border-white/15 p-0.5">
                              <button
                                type="button"
                                onClick={() => onUpdateQuantity(item.id, -1)}
                                aria-label={`Decrease ${item.name} quantity`}
                                className="w-8 h-8 rounded-lg flex items-center justify-center text-[#171717] hover:bg-[#FFF1E4] dark:text-white/80 dark:hover:text-white dark:hover:bg-white/10 cursor-pointer"
                              >
                                <Minus className="w-3.5 h-3.5" />
                              </button>
                              <span className="w-8 text-center text-xs font-mono font-bold tabular-nums text-[#171717] dark:text-white">
                                {quantity}
                              </span>
                              <button
                                type="button"
                                onClick={() => onUpdateQuantity(item.id, 1)}
                                aria-label={`Increase ${item.name} quantity`}
                                className="w-8 h-8 rounded-lg flex items-center justify-center text-[#171717] hover:bg-[#FFF1E4] dark:text-white/80 dark:hover:text-white dark:hover:bg-white/10 cursor-pointer"
                              >
                                <Plus className="w-3.5 h-3.5" />
                              </button>
                            </div>

                            <button
                              type="button"
                              onClick={() => onRemoveItem(item.id)}
                              aria-label={`Remove ${item.name} from order`}
                              className="w-8 h-8 rounded-lg flex items-center justify-center text-[#686868] hover:text-[#F26722] dark:text-white/50 dark:hover:text-[#FF671F] transition-colors cursor-pointer"
                            >
                              <Trash2 className="w-4 h-4" />
                            </button>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>

                  {/* Clear Cart Action */}
                  <div className="flex justify-end">
                    <button
                      type="button"
                      onClick={onClearCart}
                      className="text-xs text-[#686868] hover:text-[#F26722] dark:text-white/55 dark:hover:text-[#EBCB8B] transition-colors cursor-pointer"
                    >
                      Clear all items
                    </button>
                  </div>

                  {/* Checkout Form */}
                  <form
                    id="whatsapp-checkout-form"
                    onSubmit={handleCheckout}
                    className="pt-4 border-t border-[#F5E7D2] dark:border-white/12 space-y-4"
                  >
                    <div className="font-display text-sm font-normal uppercase tracking-[0.12em] text-[#681B20] dark:text-[#EBCB8B]">
                      Order Details
                    </div>

                    {/* Delivery / Pickup Toggle */}
                    <div className="grid grid-cols-2 gap-2 p-1 rounded-xl bg-[#FFF9F3] dark:bg-[#080808]/85 border border-[#F5E7D2] dark:border-white/15">
                      {(['delivery', 'pickup'] as const).map((mode) => (
                        <button
                          key={mode}
                          type="button"
                          onClick={() => setFulfillment(mode)}
                          className={`py-2.5 text-xs font-bold rounded-lg capitalize transition-all cursor-pointer ${
                            fulfillment === mode
                              ? 'bg-gradient-to-r from-[#681B20] via-[#F26722] to-[#F26722] dark:from-[#681B20] dark:via-[#FF671F] dark:to-[#EBCB8B] text-white'
                              : 'text-[#686868] hover:text-[#171717] dark:text-white/70 dark:hover:text-white'
                          }`}
                        >
                          {mode}
                        </button>
                      ))}
                    </div>

                    <div>
                      <label
                        htmlFor="checkout-name"
                        className="block text-xs font-semibold text-[#171717] dark:text-white/80 mb-1.5"
                      >
                        Full Name *
                      </label>
                      <input
                        id="checkout-name"
                        type="text"
                        required
                        value={customerName}
                        onChange={(e) => setCustomerName(e.target.value)}
                        placeholder="Enter your name"
                        className="w-full rounded-xl bg-white dark:bg-[#080808]/85 border border-[#F5E7D2] dark:border-white/18 px-4 py-3 text-sm text-[#171717] dark:text-white placeholder:text-[#686868]/60 dark:placeholder:text-white/35 focus:outline-none focus:border-[#F26722] dark:focus:border-[#EBCB8B]"
                      />
                    </div>

                    {fulfillment === 'delivery' ? (
                      <div>
                        <label
                          htmlFor="checkout-address"
                          className="block text-xs font-semibold text-[#171717] dark:text-white/80 mb-1.5"
                        >
                          Delivery Address *
                        </label>
                        <textarea
                          id="checkout-address"
                          rows={2}
                          required
                          value={address}
                          onChange={(e) => setAddress(e.target.value)}
                          placeholder="Street, block, or nearby landmark"
                          className="w-full rounded-xl bg-white dark:bg-[#080808]/85 border border-[#F5E7D2] dark:border-white/18 px-4 py-2.5 text-sm text-[#171717] dark:text-white placeholder:text-[#686868]/60 dark:placeholder:text-white/35 focus:outline-none focus:border-[#F26722] dark:focus:border-[#EBCB8B]"
                        />
                      </div>
                    ) : (
                      <div className="rounded-xl bg-[#FFF9F3] dark:bg-white/[0.04] border border-[#F5E7D2] dark:border-white/12 px-4 py-3 text-xs text-[#686868] dark:text-white/75">
                        Pickup from:{' '}
                        <strong className="text-[#171717] dark:text-white">
                          {FIVE_FAST_FOOD_CONFIG.address ||
                            `${FIVE_FAST_FOOD_CONFIG.name} Counter`}
                        </strong>
                      </div>
                    )}

                    <div>
                      <label
                        htmlFor="checkout-notes"
                        className="block text-xs font-semibold text-[#171717] dark:text-white/80 mb-1.5"
                      >
                        Order Notes (Optional)
                      </label>
                      <input
                        id="checkout-notes"
                        type="text"
                        value={notes}
                        onChange={(e) => setNotes(e.target.value)}
                        placeholder="Spice preference or instructions"
                        className="w-full rounded-xl bg-white dark:bg-[#080808]/85 border border-[#F5E7D2] dark:border-white/18 px-4 py-3 text-sm text-[#171717] dark:text-white placeholder:text-[#686868]/60 dark:placeholder:text-white/35 focus:outline-none focus:border-[#F26722] dark:focus:border-[#EBCB8B]"
                      />
                    </div>

                    {!FIVE_FAST_FOOD_CONFIG.whatsappNumber && (
                      <p className="text-[11px] leading-relaxed text-[#681B20] dark:text-[#EBCB8B]/80">
                        Note: WhatsApp destination number is configurable in{' '}
                        <code className="font-mono">restaurantConfig.ts</code>. Confirming
                        prepares your complete formatted WhatsApp order.
                      </p>
                    )}

                    {errorMsg && (
                      <div
                        role="alert"
                        className="rounded-xl bg-[#FFF1E4] dark:bg-[#681B20]/60 border border-[#F26722]/60 px-4 py-2.5 text-xs text-[#171717] dark:text-white"
                      >
                        {errorMsg}
                      </div>
                    )}

                    {orderSubmitted && (
                      <div className="rounded-xl bg-[#FFF9F3] dark:bg-[#29130F] border border-[#F26722]/45 dark:border-[#EBCB8B]/40 px-4 py-2.5 text-xs text-[#681B20] dark:text-[#EBCB8B]">
                        WhatsApp order message prepared. You can also copy the formatted summary
                        below.
                      </div>
                    )}
                  </form>
                </>
              )}
            </div>

            {/* Footer Totals & Submit */}
            {cart.length > 0 && (
              <div className="px-6 py-5 border-t border-[#F5E7D2] dark:border-white/12 bg-[#FFF9F3]/95 dark:bg-[#080808]/92 space-y-4">
                <div className="flex items-center justify-between text-sm">
                  <span className="font-highlight uppercase tracking-[0.08em] text-xs font-bold text-[#686868] dark:text-white/70">
                    Total Amount
                  </span>
                  <span className="text-2xl font-bold text-[#F26722] dark:text-[#FF671F] font-highlight tabular-nums">
                    {FIVE_FAST_FOOD_CONFIG.currency} {subtotal.toLocaleString()}
                  </span>
                </div>

                <div className="flex items-center gap-2.5">
                  <MagneticButton
                    type="submit"
                    onClick={() => {
                      const form = document.getElementById(
                        'whatsapp-checkout-form'
                      ) as HTMLFormElement | null;
                      form?.requestSubmit();
                    }}
                    className="flex-1 gap-2 rounded-xl bg-gradient-to-r from-[#681B20] via-[#F26722] to-[#F26722] dark:from-[#681B20] dark:via-[#FF671F] dark:to-[#EBCB8B] px-5 py-3.5 text-xs font-bold tracking-[0.1em] text-white shadow-[0_12px_30px_-8px_rgba(242,103,34,0.45)]"
                  >
                    <MessageCircle className="w-4 h-4" />
                    <span>CONFIRM VIA WHATSAPP</span>
                  </MagneticButton>

                  <button
                    type="button"
                    onClick={handleCopySummary}
                    aria-label="Copy formatted order summary"
                    title="Copy order text"
                    className="w-12 h-12 rounded-xl liquid-glass-subtle flex items-center justify-center text-[#171717] dark:text-white hover:border-[#F26722]/45 dark:hover:border-[#EBCB8B]/45 cursor-pointer shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F26722] dark:focus-visible:ring-[#EBCB8B]"
                  >
                    {copied ? (
                      <Check className="w-4 h-4 text-[#F26722] dark:text-[#EBCB8B]" />
                    ) : (
                      <Copy className="w-4 h-4" />
                    )}
                  </button>
                </div>
              </div>
            )}
          </motion.aside>
        </div>
      )}
    </AnimatePresence>
  );
}
