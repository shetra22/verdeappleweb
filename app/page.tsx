'use client';

import React, { useState, useCallback } from 'react';
import dynamic from 'next/dynamic';
import Navbar from '@/components/Navbar';
import ProductBottleScroll from '@/components/ProductBottleScroll';
import CraftDetailsSection from '@/components/CraftDetailsSection';
import FreshnessSection from '@/components/FreshnessSection';
import BuyNowSection from '@/components/BuyNowSection';
import CartDrawer, { type CartItem } from '@/components/CartDrawer';
import Footer from '@/components/Footer';
import { VERDE_PRODUCT, type ProductEdition } from '@/data/products';

const ThreeBottleStage = dynamic(
  () => import('@/components/ThreeBottleStage'),
  {
    ssr: false,
    loading: () => (
      <section className="py-28 px-6 text-center bg-verde-black">
        <p className="verde-eyebrow text-verde-ivory/50">
          Initializing Interactive 3D Stage...
        </p>
      </section>
    ),
  }
);

export default function HomePage() {
  const [cartItems, setCartItems] = useState<CartItem[]>([]);
  const [isCartOpen, setIsCartOpen] = useState(false);

  const addItemToCart = useCallback(
    (edition: ProductEdition, quantity: number, giftNote?: string) => {
      const key = `${edition.id}::${giftNote || ''}`;
      setCartItems((prev) => {
        const existing = prev.find((item) => item.key === key);
        if (existing) {
          return prev.map((item) =>
            item.key === key
              ? { ...item, quantity: item.quantity + quantity }
              : item
          );
        }
        return [...prev, { key, edition, quantity, giftNote }];
      });
    },
    []
  );

  const handleBuyNow = useCallback(
    (edition: ProductEdition, quantity: number, giftNote?: string) => {
      addItemToCart(edition, quantity, giftNote);
      setIsCartOpen(true);
    },
    [addItemToCart]
  );

  const handleUpdateQuantity = useCallback((key: string, quantity: number) => {
    if (quantity <= 0) {
      setCartItems((prev) => prev.filter((item) => item.key !== key));
      return;
    }
    setCartItems((prev) =>
      prev.map((item) => (item.key === key ? { ...item, quantity } : item))
    );
  }, []);

  const handleRemoveItem = useCallback((key: string) => {
    setCartItems((prev) => prev.filter((item) => item.key !== key));
  }, []);

  const handleClearCart = useCallback(() => {
    setCartItems([]);
  }, []);

  const handleQuickAcquire = useCallback(() => {
    const acquireSection = document.getElementById('acquire');
    if (acquireSection) {
      acquireSection.scrollIntoView({ behavior: 'smooth' });
    }
  }, []);

  const totalCount = cartItems.reduce((sum, item) => sum + item.quantity, 0);

  return (
    <main className="relative min-h-screen bg-verde-black text-white selection:bg-verde-forest selection:text-verde-ivory">
      <Navbar
        cartCount={totalCount}
        onOpenCart={() => setIsCartOpen(true)}
      />

      {/* 500vh Cinematic Scroll Sequence Engine */}
      <ProductBottleScroll
        product={VERDE_PRODUCT}
        onQuickAcquire={handleQuickAcquire}
      />

      {/* Interactive 3D Three.js / React Three Fiber Stage */}
      <ThreeBottleStage />

      {/* GSAP & Framer Motion Craft, Stats & Tasting Notes */}
      <CraftDetailsSection product={VERDE_PRODUCT} />

      {/* Orchard Provenance & Sensory Freshness */}
      <FreshnessSection product={VERDE_PRODUCT} />

      {/* Luxury E-Commerce Allocation Selector */}
      <BuyNowSection
        product={VERDE_PRODUCT}
        onAddToCart={addItemToCart}
        onBuyNow={handleBuyNow}
      />

      <Footer />

      <CartDrawer
        isOpen={isCartOpen}
        onClose={() => setIsCartOpen(false)}
        items={cartItems}
        onUpdateQuantity={handleUpdateQuantity}
        onRemoveItem={handleRemoveItem}
        onClearCart={handleClearCart}
      />
    </main>
  );
}
