import { useMemo, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Plus, Minus, Search, ShoppingBag, X } from 'lucide-react';
import { MENU_CATEGORIES, MENU_ITEMS } from '../data/cafeData';
import type { BagEntry, MenuCategory, MenuItem } from '../types/cafe';
import { filterMenuItems, formatINR } from '../utils/cafeLogic';
import { SafeImage } from './SafeImage';
import { RevealBlock, SpotlightSurface } from './motion/MotionPrimitives';

interface MenuSectionProps {
  bag: BagEntry[];
  onAddItem: (item: MenuItem) => void;
  onUpdateQty: (itemId: string, delta: number) => void;
  onOpenBag: () => void;
}

export function MenuSection({
  bag,
  onAddItem,
  onUpdateQty,
  onOpenBag,
}: MenuSectionProps) {
  const [category, setCategory] = useState<MenuCategory>('All');
  const [vegOnly, setVegOnly] = useState(false);
  const [query, setQuery] = useState('');

  const bagCountMap = useMemo(() => {
    const map = new Map<string, number>();
    for (const entry of bag) {
      map.set(entry.item.id, entry.quantity);
    }
    return map;
  }, [bag]);

  const totalBagItems = useMemo(
    () => bag.reduce((sum, entry) => sum + entry.quantity, 0),
    [bag]
  );

  const signatureDishes = useMemo(
    () => MENU_ITEMS.filter((item) => Boolean(item.image)).slice(0, 4),
    []
  );

  const filteredItems = useMemo(() => {
    const matches = filterMenuItems(MENU_ITEMS, { category, vegOnly, query });
    if (category === 'All' && !vegOnly && query.trim() === '') {
      return matches.filter((item) => !item.image);
    }
    return matches;
  }, [category, vegOnly, query]);

  return (
    <section id="menu" className="scroll-mt-16 bg-[#F7F6F2] py-20 md:py-28">
      <div className="mx-auto max-w-7xl px-5 md:px-10">
        <RevealBlock className="flex flex-col justify-between gap-6 border-b border-[#DEDBD2] pb-10 md:flex-row md:items-end">
          <div className="max-w-2xl">
            <p className="text-xs font-medium tracking-wide text-[#565F58]">
              01. Kitchen & Espresso Bar
            </p>
            <h2 className="mt-2 font-display text-[clamp(2rem,3.6vw,3.1rem)] leading-[1.1] font-normal tracking-[-0.02em] text-[#151A17] [text-wrap:balance]">
              Crafted for slow mornings and easy evenings.
            </h2>
          </div>

          <button
            type="button"
            onClick={onOpenBag}
            className="inline-flex min-h-[44px] w-fit cursor-pointer items-center gap-2.5 rounded-sm border border-[#151A17] bg-transparent px-5 py-2.5 text-sm font-medium text-[#151A17] transition-colors hover:bg-[#151A17] hover:text-[#F7F6F2]"
          >
            <ShoppingBag className="h-4 w-4" aria-hidden="true" />
            <span>Pre-Order Bag</span>
            <span className="font-mono text-xs tabular-nums">({totalBagItems})</span>
          </button>
        </RevealBlock>

        <div className="mt-12 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {signatureDishes.map((dish, idx) => {
            const qty = bagCountMap.get(dish.id) ?? 0;
            return (
              <RevealBlock key={dish.id} delay={idx * 0.06}>
                <SpotlightSurface className="group flex h-full flex-col rounded-sm border border-[#DEDBD2] bg-[#FCFBF8] transition-colors hover:border-[#1F4A38]/40">
                  <div className="flex h-full flex-col">
                    <div className="aspect-[4/3] w-full overflow-hidden bg-[#EFEDE7]">
                      <SafeImage
                        src={dish.image ?? ''}
                        alt={dish.name}
                        className="h-full w-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.04]"
                      />
                    </div>
                    <div className="flex flex-1 flex-col p-4">
                      <div className="flex items-center gap-2 text-xs text-[#565F58]">
                        <span>{dish.category}</span>
                        <span aria-hidden="true">·</span>
                        <span>{dish.isVeg ? 'Veg' : 'Non-Veg'}</span>
                      </div>
                      <h3 className="mt-1.5 font-display text-lg font-medium text-[#151A17]">
                        {dish.name}
                      </h3>
                      <p className="mt-1.5 flex-1 text-xs leading-relaxed text-[#565F58]">
                        {dish.description}
                      </p>
                      <div className="mt-4 flex items-center justify-between border-t border-[#DEDBD2]/70 pt-3">
                        <span className="font-mono text-sm font-medium text-[#151A17] tabular-nums">
                          {formatINR(dish.price)}
                        </span>
                        {qty === 0 ? (
                          <button
                            type="button"
                            onClick={() => onAddItem(dish)}
                            aria-label={`Add ${dish.name} to bag`}
                            className="inline-flex min-h-[34px] cursor-pointer items-center gap-1 rounded-sm bg-[#1F4A38] px-3 py-1.5 text-xs font-medium text-[#F7F6F2] transition-colors hover:bg-[#163629]"
                          >
                            <Plus className="h-3.5 w-3.5" aria-hidden="true" />
                            <span>Add</span>
                          </button>
                        ) : (
                          <div className="flex items-center gap-1 rounded-sm border border-[#DEDBD2] bg-[#F7F6F2] p-0.5">
                            <button
                              type="button"
                              aria-label={`Remove one ${dish.name}`}
                              onClick={() => onUpdateQty(dish.id, -1)}
                              className="inline-flex h-7 w-7 cursor-pointer items-center justify-center text-[#151A17] hover:bg-[#EFEDE7]"
                            >
                              <Minus className="h-3 w-3" aria-hidden="true" />
                            </button>
                            <span className="min-w-[20px] text-center font-mono text-xs font-medium tabular-nums">
                              {qty}
                            </span>
                            <button
                              type="button"
                              aria-label={`Add one more ${dish.name}`}
                              onClick={() => onUpdateQty(dish.id, 1)}
                              className="inline-flex h-7 w-7 cursor-pointer items-center justify-center text-[#151A17] hover:bg-[#EFEDE7]"
                            >
                              <Plus className="h-3 w-3" aria-hidden="true" />
                            </button>
                          </div>
                        )}
                      </div>
                    </div>
                  </div>
                </SpotlightSurface>
              </RevealBlock>
            );
          })}
        </div>

        <div className="mt-16 flex flex-col gap-5 border-t border-[#DEDBD2] pt-10 lg:flex-row lg:items-center lg:justify-between">
          <div
            role="tablist"
            aria-label="Filter menu by category"
            className="flex flex-wrap items-center gap-1.5 rounded-sm bg-[#EFEDE7] p-1"
          >
            {MENU_CATEGORIES.map((tab) => {
              const active = category === tab;
              return (
                <button
                  key={tab}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setCategory(tab)}
                  className={`relative min-h-[36px] cursor-pointer rounded-sm px-3.5 py-1.5 text-xs font-medium whitespace-nowrap shrink-0 transition-colors ${
                    active ? 'text-[#151A17]' : 'text-[#565F58] hover:text-[#151A17]'
                  }`}
                >
                  {active && (
                    <motion.span
                      layoutId="activeMenuTab"
                      transition={{ duration: 0.24, ease: [0.16, 1, 0.3, 1] }}
                      className="absolute inset-0 rounded-sm bg-[#FCFBF8] shadow-[0_1px_2px_rgba(0,0,0,0.06)]"
                    />
                  )}
                  <span className="relative z-10">{tab}</span>
                </button>
              );
            })}
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <div className="relative flex-1 sm:flex-initial">
              <Search
                className="pointer-events-none absolute top-1/2 left-3 h-4 w-4 -translate-y-1/2 text-[#565F58]"
                aria-hidden="true"
              />
              <input
                type="search"
                value={query}
                onChange={(event) => setQuery(event.target.value)}
                placeholder="Search dishes or coffee..."
                aria-label="Search menu items"
                className="min-h-[40px] w-full rounded-sm border border-[#DEDBD2] bg-[#FCFBF8] py-2 pr-9 pl-9 text-sm text-[#151A17] placeholder:text-[#565F58]/70 sm:w-64"
              />
              {query && (
                <button
                  type="button"
                  aria-label="Clear menu search"
                  onClick={() => setQuery('')}
                  className="absolute top-1/2 right-2.5 -translate-y-1/2 cursor-pointer text-[#565F58] hover:text-[#151A17]"
                >
                  <X className="h-3.5 w-3.5" aria-hidden="true" />
                </button>
              )}
            </div>

            <button
              type="button"
              aria-pressed={vegOnly}
              onClick={() => setVegOnly((prev) => !prev)}
              className={`inline-flex min-h-[40px] cursor-pointer items-center gap-2 rounded-sm border px-4 py-2 text-xs font-medium whitespace-nowrap shrink-0 transition-colors ${
                vegOnly
                  ? 'border-[#1F4A38] bg-[#1F4A38] text-[#F7F6F2]'
                  : 'border-[#DEDBD2] bg-[#FCFBF8] text-[#151A17] hover:border-[#1F4A38]'
              }`}
            >
              <span>{vegOnly ? 'Veg Only: On' : 'Veg Only'}</span>
            </button>
          </div>
        </div>

        <AnimatePresence mode="wait">
          {filteredItems.length === 0 ? (
            <motion.div
              key="empty"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="mt-10 rounded-sm border border-[#DEDBD2] bg-[#FCFBF8] px-6 py-12 text-center"
            >
              <p className="font-display text-lg text-[#151A17]">
                No dishes match those filters.
              </p>
              <p className="mt-1 text-sm text-[#565F58]">
                Try clearing your search or switching back to All categories.
              </p>
              <button
                type="button"
                onClick={() => {
                  setCategory('All');
                  setVegOnly(false);
                  setQuery('');
                }}
                className="mt-4 inline-flex min-h-[40px] cursor-pointer items-center rounded-sm bg-[#1F4A38] px-4 py-2 text-xs font-medium text-[#F7F6F2]"
              >
                Reset Menu Filters
              </button>
            </motion.div>
          ) : (
            <motion.div
              key={`${category}-${vegOnly}-${query}`}
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.22 }}
              className="mt-8 grid grid-cols-1 gap-x-12 md:grid-cols-2"
            >
              {filteredItems.map((item) => {
                const qty = bagCountMap.get(item.id) ?? 0;
                return (
                  <div
                    key={item.id}
                    className="flex items-start justify-between gap-5 border-b border-[#DEDBD2] py-5"
                  >
                    <div className="min-w-0 flex-1">
                      <div className="flex flex-wrap items-center gap-x-2 gap-y-0.5">
                        <h3 className="text-[15px] font-semibold text-[#151A17]">
                          {item.name}
                        </h3>
                        <span className="text-xs text-[#565F58]">
                          {item.isVeg ? 'Veg' : 'Non-Veg'}
                        </span>
                        {item.isSignature && (
                          <>
                            <span aria-hidden="true" className="text-xs text-[#565F58]">
                              ·
                            </span>
                            <span className="text-xs font-medium text-[#8A5B3D]">
                              House favourite
                            </span>
                          </>
                        )}
                      </div>
                      <p className="mt-1 text-sm leading-relaxed text-[#565F58]">
                        {item.description}
                      </p>
                      <p className="mt-1.5 text-xs text-[#565F58]/80">
                        {item.category} · ~<span className="tabular-nums">{item.prepMinutes}</span> min prep
                      </p>
                    </div>

                    <div className="flex shrink-0 flex-col items-end gap-2.5">
                      <span className="font-mono text-sm font-medium text-[#151A17] tabular-nums">
                        {formatINR(item.price)}
                      </span>
                      {qty === 0 ? (
                        <button
                          type="button"
                          onClick={() => onAddItem(item)}
                          aria-label={`Add ${item.name} to order`}
                          className="inline-flex min-h-[34px] cursor-pointer items-center gap-1 rounded-sm border border-[#DEDBD2] bg-[#FCFBF8] px-3 py-1 text-xs font-medium text-[#151A17] transition-colors hover:border-[#1F4A38] hover:bg-[#1F4A38] hover:text-[#F7F6F2]"
                        >
                          <Plus className="h-3 w-3" aria-hidden="true" />
                          <span>Add</span>
                        </button>
                      ) : (
                        <div className="flex items-center gap-1 rounded-sm border border-[#1F4A38] bg-[#FCFBF8] p-0.5">
                          <button
                            type="button"
                            aria-label={`Decrease quantity of ${item.name}`}
                            onClick={() => onUpdateQty(item.id, -1)}
                            className="inline-flex h-7 w-7 cursor-pointer items-center justify-center text-[#151A17] hover:bg-[#EFEDE7]"
                          >
                            <Minus className="h-3 w-3" aria-hidden="true" />
                          </button>
                          <span className="min-w-[20px] text-center font-mono text-xs font-medium tabular-nums">
                            {qty}
                          </span>
                          <button
                            type="button"
                            aria-label={`Increase quantity of ${item.name}`}
                            onClick={() => onUpdateQty(item.id, 1)}
                            className="inline-flex h-7 w-7 cursor-pointer items-center justify-center text-[#151A17] hover:bg-[#EFEDE7]"
                          >
                            <Plus className="h-3 w-3" aria-hidden="true" />
                          </button>
                        </div>
                      )}
                    </div>
                  </div>
                );
              })}
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </section>
  );
}
