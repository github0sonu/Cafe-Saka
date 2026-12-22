import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Check, Copy, Minus, Plus, Send, Trash2, X } from 'lucide-react';
import { CAFE_PROFILE } from '../data/cafeData';
import type { BagEntry } from '../types/cafe';
import {
  buildWhatsAppOrderMessage,
  calculateBagTotals,
  formatINR,
} from '../utils/cafeLogic';

interface BagDrawerProps {
  open: boolean;
  bag: BagEntry[];
  onClose: () => void;
  onUpdateQty: (itemId: string, delta: number) => void;
  onClearBag: () => void;
}

export function BagDrawer({
  open,
  bag,
  onClose,
  onUpdateQty,
  onClearBag,
}: BagDrawerProps) {
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (!open) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [open, onClose]);

  const totals = calculateBagTotals(bag);
  const message = buildWhatsAppOrderMessage(bag);
  const whatsappUrl = `https://wa.me/${CAFE_PROFILE.whatsappNumber}?text=${encodeURIComponent(message)}`;

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(message);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      setCopied(false);
    }
  };

  return (
    <AnimatePresence>
      {open && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Pre-order bag"
          className="fixed inset-0 z-50 flex justify-end"
        >
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 bg-[#0E1310]/55 backdrop-blur-[2px]"
          />

          <motion.aside
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ duration: 0.28, ease: [0.16, 1, 0.3, 1] }}
            className="relative z-10 flex h-full w-full max-w-md flex-col bg-[#F7F6F2] text-[#151A17] shadow-2xl"
          >
            <div className="flex items-center justify-between border-b border-[#DEDBD2] px-6 py-5">
              <div>
                <h2 className="font-display text-xl font-normal">Pre-Order Bag</h2>
                <p className="text-xs text-[#565F58]">
                  <span className="tabular-nums">{totals.itemCount}</span>{' '}
                  {totals.itemCount === 1 ? 'item' : 'items'} selected
                </p>
              </div>
              <button
                type="button"
                onClick={onClose}
                aria-label="Close pre-order bag"
                className="inline-flex h-10 w-10 cursor-pointer items-center justify-center rounded-sm text-[#565F58] hover:bg-[#EFEDE7] hover:text-[#151A17]"
              >
                <X className="h-5 w-5" aria-hidden="true" />
              </button>
            </div>

            <div className="flex-1 overflow-y-auto px-6 py-5">
              {bag.length === 0 ? (
                <div className="flex h-full flex-col items-center justify-center text-center">
                  <p className="font-display text-lg text-[#151A17]">Your bag is empty</p>
                  <p className="mt-2 max-w-xs text-sm text-[#565F58]">
                    Add coffee, jowar-crust pizzas, or desserts from the menu to estimate
                    your bill or send a quick WhatsApp order.
                  </p>
                  <button
                    type="button"
                    onClick={onClose}
                    className="mt-6 inline-flex min-h-[42px] cursor-pointer items-center rounded-sm bg-[#1F4A38] px-5 py-2.5 text-sm font-medium text-[#F7F6F2]"
                  >
                    Browse Menu
                  </button>
                </div>
              ) : (
                <ul className="divide-y divide-[#DEDBD2]">
                  {bag.map(({ item, quantity }) => (
                    <li key={item.id} className="flex items-start justify-between gap-4 py-4">
                      <div className="min-w-0 flex-1">
                        <h3 className="text-sm font-semibold text-[#151A17]">
                          {item.name}
                        </h3>
                        <p className="mt-0.5 text-xs text-[#565F58]">
                          {item.isVeg ? 'Veg' : 'Non-Veg'} ·{' '}
                          <span className="font-mono tabular-nums">
                            {formatINR(item.price)}
                          </span>{' '}
                          each
                        </p>
                        <div className="mt-3 flex items-center gap-2">
                          <div className="inline-flex items-center rounded-sm border border-[#DEDBD2] bg-[#FCFBF8]">
                            <button
                              type="button"
                              aria-label={`Remove one ${item.name} from bag`}
                              onClick={() => onUpdateQty(item.id, -1)}
                              className="inline-flex h-8 w-8 cursor-pointer items-center justify-center hover:bg-[#EFEDE7]"
                            >
                              <Minus className="h-3.5 w-3.5" aria-hidden="true" />
                            </button>
                            <span className="min-w-[26px] text-center font-mono text-xs font-medium tabular-nums">
                              {quantity}
                            </span>
                            <button
                              type="button"
                              aria-label={`Add one more ${item.name} in bag`}
                              onClick={() => onUpdateQty(item.id, 1)}
                              className="inline-flex h-8 w-8 cursor-pointer items-center justify-center hover:bg-[#EFEDE7]"
                            >
                              <Plus className="h-3.5 w-3.5" aria-hidden="true" />
                            </button>
                          </div>
                        </div>
                      </div>
                      <span className="font-mono text-sm font-medium text-[#151A17] tabular-nums">
                        {formatINR(item.price * quantity)}
                      </span>
                    </li>
                  ))}
                </ul>
              )}
            </div>

            {bag.length > 0 && (
              <div className="border-t border-[#DEDBD2] bg-[#FCFBF8] px-6 py-5">
                <dl className="space-y-2 text-sm">
                  <div className="flex items-center justify-between text-[#565F58]">
                    <dt>Subtotal</dt>
                    <dd className="font-mono tabular-nums">{formatINR(totals.subtotal)}</dd>
                  </div>
                  <div className="flex items-center justify-between text-[#565F58]">
                    <dt>Estimated GST (5%)</dt>
                    <dd className="font-mono tabular-nums">{formatINR(totals.gst)}</dd>
                  </div>
                  <div className="flex items-center justify-between text-xs text-[#565F58]">
                    <dt>Estimated kitchen time</dt>
                    <dd className="tabular-nums">~{totals.estimatedPrepMinutes} mins</dd>
                  </div>
                  <div className="flex items-center justify-between border-t border-[#DEDBD2] pt-3 text-base font-semibold text-[#151A17]">
                    <dt>Estimated Total</dt>
                    <dd className="font-mono tabular-nums">{formatINR(totals.total)}</dd>
                  </div>
                </dl>

                <div className="mt-5 flex flex-col gap-2.5">
                  <a
                    href={whatsappUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-[44px] w-full items-center justify-center gap-2 rounded-sm bg-[#1F4A38] px-5 py-2.5 text-sm font-medium text-[#F7F6F2] transition-colors hover:bg-[#163629]"
                  >
                    <Send className="h-4 w-4" aria-hidden="true" />
                    <span>Send Order on WhatsApp</span>
                  </a>

                  <div className="flex items-center gap-2">
                    <button
                      type="button"
                      onClick={handleCopy}
                      className="inline-flex min-h-[40px] flex-1 cursor-pointer items-center justify-center gap-1.5 rounded-sm border border-[#DEDBD2] bg-[#F7F6F2] px-3 py-2 text-xs font-medium text-[#151A17] hover:bg-[#EFEDE7]"
                    >
                      {copied ? (
                        <>
                          <Check className="h-3.5 w-3.5 text-[#1F4A38]" aria-hidden="true" />
                          <span>Order Copied</span>
                        </>
                      ) : (
                        <>
                          <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                          <span>Copy Summary</span>
                        </>
                      )}
                    </button>
                    <button
                      type="button"
                      onClick={onClearBag}
                      aria-label="Clear all items from bag"
                      className="inline-flex min-h-[40px] cursor-pointer items-center justify-center gap-1.5 rounded-sm border border-[#DEDBD2] px-3 py-2 text-xs font-medium text-[#565F58] hover:border-[#8A3B2B] hover:text-[#8A3B2B]"
                    >
                      <Trash2 className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>Clear</span>
                    </button>
                  </div>
                </div>
              </div>
            )}
          </motion.aside>
        </div>
      )}
    </AnimatePresence>
  );
}
