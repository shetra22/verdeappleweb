'use client';

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  X,
  Minus,
  Plus,
  Trash2,
  ShoppingBag,
  CheckCircle2,
  ArrowRight,
} from 'lucide-react';
import type { ProductEdition } from '@/data/products';

export interface CartItem {
  key: string;
  edition: ProductEdition;
  quantity: number;
  giftNote?: string;
}

interface CartDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  items: CartItem[];
  onUpdateQuantity: (key: string, quantity: number) => void;
  onRemoveItem: (key: string) => void;
  onClearCart: () => void;
}

export default function CartDrawer({
  isOpen,
  onClose,
  items,
  onUpdateQuantity,
  onRemoveItem,
  onClearCart,
}: CartDrawerProps) {
  const [checkoutStep, setCheckoutStep] = useState<'bag' | 'details' | 'confirmed'>('bag');
  const [customerName, setCustomerName] = useState('');
  const [customerEmail, setCustomerEmail] = useState('');
  const [deliveryAddress, setDeliveryAddress] = useState('');
  const [formError, setFormError] = useState('');
  const [orderRef, setOrderRef] = useState('');

  const subtotal = items.reduce(
    (sum, item) => sum + item.edition.priceNumeric * item.quantity,
    0
  );
  const complimentaryThreshold = 80;
  const remainingForFreeCourier = Math.max(0, complimentaryThreshold - subtotal);
  const courierFee = subtotal === 0 || remainingForFreeCourier === 0 ? 0 : 10;
  const grandTotal = subtotal + courierFee;

  const handleClose = () => {
    if (checkoutStep === 'confirmed') {
      setCheckoutStep('bag');
    }
    onClose();
  };

  const handleSubmitOrder = (e: React.FormEvent) => {
    e.preventDefault();
    if (!customerName.trim() || !customerEmail.includes('@') || !deliveryAddress.trim()) {
      setFormError('Please provide your name, a valid email address, and delivery address.');
      return;
    }
    setFormError('');
    const ref = `VRD-${Math.floor(100000 + Math.random() * 900000)}`;
    setOrderRef(ref);
    setCheckoutStep('confirmed');
    onClearCart();
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={handleClose}
            className="fixed inset-0 z-50 bg-black/75 backdrop-blur-sm"
          />

          {/* Drawer Panel */}
          <motion.aside
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ type: 'spring', damping: 28, stiffness: 280 }}
            aria-label="Shopping Bag"
            className="fixed top-0 right-0 bottom-0 z-50 w-full max-w-md border-l border-verde-ivory/15 bg-verde-black/95 backdrop-blur-xl flex flex-col"
          >
            {/* Header */}
            <div className="flex items-center justify-between border-b border-verde-ivory/10 px-6 py-5">
              <div className="flex items-center gap-2.5">
                <ShoppingBag className="h-4 w-4 text-verde-gold" />
                <span className="text-sm uppercase tracking-[0.24em] text-verde-ivory">
                  {checkoutStep === 'confirmed'
                    ? 'Reservation Confirmed'
                    : checkoutStep === 'details'
                      ? 'Chilled Dispatch'
                      : 'Your Reserve Bag'}
                </span>
              </div>
              <button
                type="button"
                onClick={handleClose}
                aria-label="Close bag"
                className="flex h-8 w-8 items-center justify-center rounded-full border border-verde-ivory/15 text-verde-ivory/75 hover:text-verde-ivory"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            {/* Body */}
            <div className="flex-1 overflow-y-auto px-6 py-6">
              {checkoutStep === 'confirmed' ? (
                <div className="flex h-full flex-col items-center justify-center text-center space-y-5 py-10">
                  <div className="flex h-16 w-16 items-center justify-center rounded-full border border-verde-apple/40 bg-verde-apple/15 text-verde-apple">
                    <CheckCircle2 className="h-8 w-8" />
                  </div>
                  <div>
                    <span className="verde-eyebrow text-verde-gold block mb-2">
                      Reference {orderRef}
                    </span>
                    <h3 className="text-2xl font-light text-verde-ivory">
                      Your VERDÉ Allocation Is Reserved
                    </h3>
                  </div>
                  <p className="text-sm text-verde-ivory/70 font-light max-w-xs leading-relaxed">
                    Thank you, {customerName}. A chilled dispatch confirmation has
                    been prepared for <span className="text-verde-ivory">{customerEmail}</span>.
                  </p>
                  <button
                    type="button"
                    onClick={handleClose}
                    className="mt-4 rounded-full bg-verde-apple px-7 py-3 text-xs font-semibold uppercase tracking-[0.2em] text-verde-black hover:brightness-110 transition-all"
                  >
                    Return to Experience
                  </button>
                </div>
              ) : items.length === 0 ? (
                <div className="flex h-full flex-col items-center justify-center text-center space-y-4 py-12">
                  <div className="flex h-14 w-14 items-center justify-center rounded-full border border-verde-ivory/10 bg-verde-emerald/30 text-verde-gold">
                    <ShoppingBag className="h-6 w-6" />
                  </div>
                  <p className="text-lg font-light text-verde-ivory">
                    Your bag is currently empty
                  </p>
                  <p className="text-xs text-verde-ivory/55 max-w-xs">
                    Select a Single Reserve Flacon, Emerald Quartet Coffret, or Grand
                    Orchard Case to begin.
                  </p>
                </div>
              ) : checkoutStep === 'bag' ? (
                <div className="space-y-5">
                  {/* Complimentary courier progress */}
                  <div className="rounded-2xl border border-verde-ivory/10 bg-verde-emerald/25 p-4">
                    <p className="text-xs text-verde-ivory/80">
                      {remainingForFreeCourier === 0
                        ? 'Complimentary chilled insulated courier unlocked.'
                        : `Add RM ${remainingForFreeCourier.toFixed(2)} more for complimentary chilled courier.`}
                    </p>
                    <div className="mt-2.5 h-1 w-full overflow-hidden rounded-full bg-verde-black">
                      <div
                        className="h-full bg-gradient-to-r from-verde-apple to-verde-gold transition-all duration-500"
                        style={{
                          width: `${Math.min(100, (subtotal / complimentaryThreshold) * 100)}%`,
                        }}
                      />
                    </div>
                  </div>

                  {/* Items */}
                  <div className="space-y-4">
                    {items.map((item) => (
                      <div
                        key={item.key}
                        className="rounded-2xl border border-verde-ivory/10 bg-verde-emerald/20 p-4 space-y-3"
                      >
                        <div className="flex items-start justify-between gap-3">
                          <div>
                            <h4 className="text-sm font-medium text-verde-ivory">
                              {item.edition.name}
                            </h4>
                            <p className="text-xs text-verde-ivory/55">
                              {item.edition.subtitle}
                            </p>
                            {item.giftNote && (
                              <p className="mt-1.5 text-[11px] italic text-verde-gold">
                                Card: “{item.giftNote}”
                              </p>
                            )}
                          </div>
                          <button
                            type="button"
                            onClick={() => onRemoveItem(item.key)}
                            aria-label={`Remove ${item.edition.name}`}
                            className="text-verde-ivory/40 hover:text-red-400 transition-colors"
                          >
                            <Trash2 className="h-4 w-4" />
                          </button>
                        </div>

                        <div className="flex items-center justify-between">
                          <div className="inline-flex items-center rounded-full border border-verde-ivory/15 bg-verde-black/60 p-0.5">
                            <button
                              type="button"
                              onClick={() =>
                                onUpdateQuantity(item.key, item.quantity - 1)
                              }
                              aria-label="Decrease quantity"
                              className="flex h-7 w-7 items-center justify-center rounded-full text-verde-ivory/75 hover:text-verde-ivory"
                            >
                              <Minus className="h-3 w-3" />
                            </button>
                            <span className="w-8 text-center text-xs font-medium text-verde-ivory">
                              {item.quantity}
                            </span>
                            <button
                              type="button"
                              onClick={() =>
                                onUpdateQuantity(item.key, item.quantity + 1)
                              }
                              aria-label="Increase quantity"
                              className="flex h-7 w-7 items-center justify-center rounded-full text-verde-ivory/75 hover:text-verde-ivory"
                            >
                              <Plus className="h-3 w-3" />
                            </button>
                          </div>

                          <span className="text-sm font-medium text-verde-ivory">
                            RM {(item.edition.priceNumeric * item.quantity).toFixed(2)}
                          </span>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              ) : (
                <form id="verde-checkout-form" onSubmit={handleSubmitOrder} className="space-y-4">
                  <p className="text-xs text-verde-ivory/65 leading-relaxed">
                    Enter your recipient details below to complete your VERDÉ chilled
                    reserve allocation.
                  </p>

                  <div>
                    <label className="block text-[11px] uppercase tracking-[0.2em] text-verde-ivory/55 mb-1.5">
                      Full Name
                    </label>
                    <input
                      type="text"
                      required
                      value={customerName}
                      onChange={(e) => setCustomerName(e.target.value)}
                      placeholder="Alya Rahman"
                      className="w-full rounded-xl border border-verde-ivory/15 bg-verde-emerald/25 px-4 py-3 text-sm text-verde-ivory placeholder:text-verde-ivory/35 focus:border-verde-gold focus:outline-none"
                    />
                  </div>

                  <div>
                    <label className="block text-[11px] uppercase tracking-[0.2em] text-verde-ivory/55 mb-1.5">
                      Email Address
                    </label>
                    <input
                      type="email"
                      required
                      value={customerEmail}
                      onChange={(e) => setCustomerEmail(e.target.value)}
                      placeholder="alya@example.com"
                      className="w-full rounded-xl border border-verde-ivory/15 bg-verde-emerald/25 px-4 py-3 text-sm text-verde-ivory placeholder:text-verde-ivory/35 focus:border-verde-gold focus:outline-none"
                    />
                  </div>

                  <div>
                    <label className="block text-[11px] uppercase tracking-[0.2em] text-verde-ivory/55 mb-1.5">
                      Delivery Address
                    </label>
                    <textarea
                      required
                      rows={3}
                      value={deliveryAddress}
                      onChange={(e) => setDeliveryAddress(e.target.value)}
                      placeholder="Street, postcode, city..."
                      className="w-full rounded-xl border border-verde-ivory/15 bg-verde-emerald/25 px-4 py-3 text-sm text-verde-ivory placeholder:text-verde-ivory/35 focus:border-verde-gold focus:outline-none"
                    />
                  </div>

                  {formError && (
                    <p className="text-xs text-amber-300">{formError}</p>
                  )}
                </form>
              )}
            </div>

            {/* Footer Totals */}
            {items.length > 0 && checkoutStep !== 'confirmed' && (
              <div className="border-t border-verde-ivory/10 px-6 py-5 space-y-4 bg-verde-black/80">
                <div className="space-y-1.5 text-xs">
                  <div className="flex justify-between text-verde-ivory/65">
                    <span>Subtotal</span>
                    <span>RM {subtotal.toFixed(2)}</span>
                  </div>
                  <div className="flex justify-between text-verde-ivory/65">
                    <span>Insulated Chilled Courier</span>
                    <span>
                      {courierFee === 0 ? 'Complimentary' : `RM ${courierFee.toFixed(2)}`}
                    </span>
                  </div>
                  <div className="flex justify-between text-base font-medium text-verde-ivory pt-2 border-t border-verde-ivory/10">
                    <span>Total</span>
                    <span className="text-verde-gold">
                      RM {grandTotal.toFixed(2)}
                    </span>
                  </div>
                </div>

                {checkoutStep === 'bag' ? (
                  <button
                    type="button"
                    onClick={() => setCheckoutStep('details')}
                    className="w-full inline-flex items-center justify-center gap-2 rounded-full bg-gradient-to-r from-verde-apple to-verde-gold py-3.5 text-xs font-semibold uppercase tracking-[0.2em] text-verde-black hover:brightness-110 transition-all"
                  >
                    Proceed to Dispatch
                    <ArrowRight className="h-4 w-4" />
                  </button>
                ) : (
                  <div className="grid grid-cols-3 gap-2">
                    <button
                      type="button"
                      onClick={() => setCheckoutStep('bag')}
                      className="col-span-1 rounded-full border border-verde-ivory/20 py-3 text-xs uppercase tracking-wider text-verde-ivory/80 hover:text-verde-ivory"
                    >
                      Back
                    </button>
                    <button
                      type="submit"
                      form="verde-checkout-form"
                      className="col-span-2 rounded-full bg-gradient-to-r from-verde-apple to-verde-gold py-3 text-xs font-semibold uppercase tracking-[0.2em] text-verde-black hover:brightness-110 transition-all"
                    >
                      Confirm Reserve
                    </button>
                  </div>
                )}
              </div>
            )}
          </motion.aside>
        </>
      )}
    </AnimatePresence>
  );
}
