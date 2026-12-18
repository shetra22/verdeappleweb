
'use client';

import React, { useState } from 'react';
import Image from 'next/image';
import { motion } from 'framer-motion';
import {
  Check,
  Minus,
  Plus,
  ShoppingBag,
  Sparkles,
  Snowflake,
} from 'lucide-react';
import type { Product, ProductEdition } from '@/data/products';

interface BuyNowSectionProps {
  product: Product;
  onAddToCart: (
    edition: ProductEdition,
    quantity: number,
    giftNote?: string
  ) => void;
  onBuyNow: (
    edition: ProductEdition,
    quantity: number,
    giftNote?: string
  ) => void;
}

export default function BuyNowSection({
  product,
  onAddToCart,
  onBuyNow,
}: BuyNowSectionProps) {
  const { buyNowSection } = product;

  const [selectedEditionId, setSelectedEditionId] = useState<string>(
    buyNowSection.editions[0]?.id ?? ''
  );

  const [quantity, setQuantity] = useState(1);
  const [includeGiftNote, setIncludeGiftNote] = useState(false);
  const [giftNote, setGiftNote] = useState('');
  const [justAdded, setJustAdded] = useState(false);

  const selectedEdition =
    buyNowSection.editions.find(
      (edition) => edition.id === selectedEditionId
    ) || buyNowSection.editions[0];

  if (!selectedEdition) {
    return null;
  }

  const totalPrice = (
    selectedEdition.priceNumeric * quantity
  ).toFixed(2);

  const handleAdd = () => {
    onAddToCart(
      selectedEdition,
      quantity,
      includeGiftNote && giftNote.trim()
        ? giftNote.trim()
        : undefined
    );

    setJustAdded(true);
    setTimeout(() => setJustAdded(false), 1800);
  };

  const handleInstantReserve = () => {
    onBuyNow(
      selectedEdition,
      quantity,
      includeGiftNote && giftNote.trim()
        ? giftNote.trim()
        : undefined
    );
  };

  return (
    <section
      id="acquire"
      className="relative scroll-mt-24 py-24 md:py-36 px-6 md:px-12 lg:px-20 bg-verde-black overflow-hidden"
    >
      <div
        aria-hidden="true"
        className="verde-glow-orb absolute bottom-0 left-1/2 -translate-x-1/2 h-[520px] w-[720px]"
      />

      <div className="relative mx-auto max-w-6xl">

        {/* Section Heading */}

        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.7 }}
          className="text-center max-w-2xl mx-auto mb-14"
        >
          <span className="verde-eyebrow text-verde-gold block mb-3">
            {buyNowSection.eyebrow}
          </span>

          <h2 className="verde-subheadline font-light text-verde-ivory mb-4">
            {buyNowSection.heading}
          </h2>

          <p className="text-sm md:text-base text-verde-ivory/70 font-light">
            {buyNowSection.subtitle}
          </p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">

          {/* Left Luxury Visual Card */}

          <div
            className="lg:col-span-5 rounded-3xl border border-verde-ivory/10 p-8 flex flex-col justify-between relative overflow-hidden"
            style={{ background: product.gradient }}
          >
            <div className="absolute inset-0 bg-gradient-to-t from-verde-black/90 via-verde-black/35 to-transparent" />

            <div className="relative z-10 flex items-center justify-between">
              <span className="rounded-full border border-verde-ivory/25 bg-verde-black/45 px-3.5 py-1 text-[10px] uppercase tracking-[0.22em] text-verde-ivory">
                {selectedEdition.badge || 'Reserve'}
              </span>

              <span className="inline-flex items-center gap-1.5 text-xs text-verde-ivory/80">
                <Snowflake className="h-3.5 w-3.5 text-verde-ivory" />
                Chilled Dispatch
              </span>
            </div>

            {/* Product Photography */}

            <div className="relative z-10 my-7 flex flex-col items-center text-center">

              <div className="relative w-full overflow-hidden rounded-2xl border border-verde-gold/30 shadow-verde-glow bg-verde-black">

                <Image
                  src="/images/verde/hero-bottle.webp"
                  alt="VERDÉ Apple Juice luxury glass bottle"
                  width={1280}
                  height={720}
                  loading="lazy"
                  className="aspect-video w-full object-cover object-center transition-transform duration-700 hover:scale-105"
                />

                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 bg-gradient-to-t from-verde-black/75 via-transparent to-verde-black/25"
                />

                <div className="absolute bottom-3 left-3 right-3 flex items-center justify-between text-[10px] uppercase tracking-[0.22em] text-verde-ivory/85">
                  <span>Orchard Reserve</span>

                  <span className="text-verde-gold">
                    {selectedEdition.volumeLabel}
                  </span>
                </div>

              </div>

              <p className="mt-5 text-xs uppercase tracking-[0.24em] text-verde-ivory/65">
                {product.name}
              </p>

              <p className="mt-1 text-2xl font-light text-verde-ivory">
                {selectedEdition.priceFormatted}
              </p>

            </div>

            {/* Product Highlights */}

            <ul className="relative z-10 space-y-2.5 border-t border-verde-ivory/10 pt-5">
              {buyNowSection.highlights.map((item, index) => (
                <li
                  key={`${item}-${index}`}
                  className="flex items-start gap-2.5 text-xs text-verde-ivory/75"
                >
                  <Check className="h-3.5 w-3.5 text-verde-gold shrink-0 mt-0.5" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>

          </div>

          {/* Right Configurator & Checkout */}

          <div className="lg:col-span-7 rounded-3xl verde-glass p-7 md:p-10 flex flex-col justify-between space-y-7">

            <div className="space-y-6">

              {/* Edition Selection */}

              <div>
                <span className="verde-eyebrow text-verde-ivory/55 block mb-3">
                  1. Select Reserve Format
                </span>

                <div className="space-y-3">

                  {buyNowSection.editions.map((edition) => {
                    const isSelected =
                      edition.id === selectedEdition.id;

                    return (
                      <button
                        key={edition.id}
                        type="button"
                        onClick={() =>
                          setSelectedEditionId(edition.id)
                        }
                        className={`w-full text-left rounded-2xl p-4 sm:p-5 border transition-all duration-300 flex items-center justify-between gap-4 ${
                          isSelected
                            ? 'border-verde-gold bg-verde-emerald/60 shadow-verde-gold'
                            : 'border-verde-ivory/10 bg-verde-black/40 hover:border-verde-apple/40'
                        }`}
                      >
                        <div>
                          <div className="flex items-center gap-2.5">

                            <span className="text-base font-medium text-verde-ivory">
                              {edition.name}
                            </span>

                            {edition.badge && (
                              <span className="rounded-full bg-verde-gold/15 border border-verde-gold/30 px-2.5 py-0.5 text-[10px] uppercase tracking-wider text-verde-gold">
                                {edition.badge}
                              </span>
                            )}

                          </div>

                          <p className="text-xs text-verde-ivory/60 mt-1">
                            {edition.subtitle}
                          </p>
                        </div>

                        <div className="text-right shrink-0">
                          <span className="text-base sm:text-lg font-medium text-verde-ivory">
                            {edition.priceFormatted}
                          </span>
                        </div>

                      </button>
                    );
                  })}

                </div>
              </div>

              {/* Quantity & Gift Note */}

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 items-center">

                <div>
                  <span className="verde-eyebrow text-verde-ivory/55 block mb-2.5">
                    2. Quantity
                  </span>

                  <div className="inline-flex items-center rounded-full border border-verde-ivory/15 bg-verde-black/50 p-1">

                    <button
                      type="button"
                      onClick={() =>
                        setQuantity((q) => Math.max(1, q - 1))
                      }
                      aria-label="Decrease quantity"
                      className="flex h-9 w-9 items-center justify-center rounded-full text-verde-ivory/75 hover:bg-verde-emerald/60 hover:text-verde-ivory transition-colors"
                    >
                      <Minus className="h-3.5 w-3.5" />
                    </button>

                    <span className="w-12 text-center text-sm font-medium text-verde-ivory">
                      {quantity}
                    </span>

                    <button
                      type="button"
                      onClick={() =>
                        setQuantity((q) => Math.min(24, q + 1))
                      }
                      aria-label="Increase quantity"
                      className="flex h-9 w-9 items-center justify-center rounded-full text-verde-ivory/75 hover:bg-verde-emerald/60 hover:text-verde-ivory transition-colors"
                    >
                      <Plus className="h-3.5 w-3.5" />
                    </button>

                  </div>
                </div>

                <div className="flex items-center sm:justify-end pt-4 sm:pt-6">

                  <label className="inline-flex items-center gap-2.5 cursor-pointer select-none text-xs text-verde-ivory/80">

                    <input
                      type="checkbox"
                      checked={includeGiftNote}
                      onChange={(e) =>
                        setIncludeGiftNote(e.target.checked)
                      }
                      className="h-4 w-4 rounded border-verde-ivory/30 bg-verde-black text-verde-apple focus:ring-verde-apple"
                    />

                    Include embossed gift card message

                  </label>

                </div>
              </div>

              {/* Gift Message Input */}

              {includeGiftNote && (
                <motion.div
                  initial={{ opacity: 0, height: 0 }}
                  animate={{ opacity: 1, height: 'auto' }}
                >
                  <input
                    type="text"
                    maxLength={120}
                    value={giftNote}
                    onChange={(e) => setGiftNote(e.target.value)}
                    placeholder="Write a personal note for your recipient..."
                    className="w-full rounded-xl border border-verde-ivory/15 bg-verde-black/60 px-4 py-3 text-sm text-verde-ivory placeholder:text-verde-ivory/35 focus:border-verde-gold focus:outline-none"
                  />
                </motion.div>
              )}

            </div>

            {/* Summary & CTA Buttons */}

            <div className="border-t border-verde-ivory/10 pt-6 space-y-4">

              <div className="flex items-baseline justify-between">

                <span className="text-xs uppercase tracking-[0.22em] text-verde-ivory/60">
                  Allocation Total
                </span>

                <span className="text-2xl md:text-3xl font-light text-verde-ivory">
                  RM {totalPrice}
                </span>

              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">

                {/* Add to Bag */}

                <button
                  type="button"
                  onClick={handleAdd}
                  className="inline-flex items-center justify-center gap-2 rounded-full border border-verde-gold/45 bg-verde-emerald/60 hover:bg-verde-forest/80 px-6 py-3.5 text-xs font-medium uppercase tracking-[0.2em] text-verde-ivory transition-all duration-300"
                >
                  {justAdded ? (
                    <>
                      <Check className="h-4 w-4 text-verde-apple" />
                      Added to Bag
                    </>
                  ) : (
                    <>
                      <ShoppingBag className="h-4 w-4 text-verde-gold" />
                      Add to Bag
                    </>
                  )}
                </button>

                {/* Reserve Now */}

                <button
                  type="button"
                  onClick={handleInstantReserve}
                  className="inline-flex items-center justify-center gap-2 rounded-full bg-gradient-to-r from-verde-apple to-verde-gold hover:brightness-110 px-6 py-3.5 text-xs font-semibold uppercase tracking-[0.2em] text-verde-black transition-all duration-300 shadow-verde-glow"
                >
                  <Sparkles className="h-4 w-4" />
                  Reserve Now
                </button>

              </div>

              <p className="text-[11px] text-verde-ivory/50 leading-relaxed">
                {buyNowSection.configurationNote}
              </p>

            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
