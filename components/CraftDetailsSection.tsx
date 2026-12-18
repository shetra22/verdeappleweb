'use client';

import React, { useEffect, useRef } from 'react';
import { motion } from 'framer-motion';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Leaf, Droplets, ShieldCheck, Wine } from 'lucide-react';
import type { Product } from '@/data/products';

interface CraftDetailsSectionProps {
  product: Product;
}

export default function CraftDetailsSection({
  product,
}: CraftDetailsSectionProps) {
  const sectionRef = useRef<HTMLElement | null>(null);

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);
    const ctx = gsap.context(() => {
      // Animate numeric stat counters on scroll
      const counters = gsap.utils.toArray<HTMLElement>('.verde-stat-number');
      counters.forEach((el) => {
        const target = Number(el.dataset.target || 0);
        const state = { val: 0 };
        gsap.to(state, {
          val: target,
          duration: 1.6,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: el,
            start: 'top 86%',
            once: true,
          },
          onUpdate: () => {
            el.textContent = Math.round(state.val).toString();
          },
        });
      });

      // Stagger feature cards
      gsap.from('.verde-craft-card', {
        y: 36,
        opacity: 0,
        duration: 0.85,
        stagger: 0.14,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: '.verde-craft-grid',
          start: 'top 82%',
          once: true,
        },
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  const featureIcons = [Leaf, Droplets, ShieldCheck];

  return (
    <section
      id="craft"
      ref={sectionRef}
      className="relative scroll-mt-24 py-24 md:py-32 px-6 md:px-12 lg:px-20 bg-verde-black overflow-hidden"
    >
      {/* Subtle architectural divider glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-0 left-1/2 -translate-x-1/2 h-px w-3/4 bg-gradient-to-r from-transparent via-verde-gold/40 to-transparent"
      />

      <div className="mx-auto max-w-7xl space-y-20">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.7 }}
          className="max-w-3xl"
        >
          <span className="verde-eyebrow text-verde-apple block mb-3">
            {product.detailsSection.eyebrow}
          </span>
          <h2 className="verde-subheadline font-light text-verde-ivory mb-5">
            {product.detailsSection.title}
          </h2>
          <p className="text-sm md:text-base text-verde-ivory/70 font-light leading-relaxed">
            {product.detailsSection.subtitle}
          </p>
        </motion.div>

        {/* Stats Strip */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-5">
          {product.stats.map((stat) => (
            <div
              key={stat.id}
              className="rounded-2xl border border-verde-ivory/10 bg-gradient-to-b from-verde-emerald/45 to-verde-black/80 p-6 transition-colors hover:border-verde-apple/40"
            >
              <div className="flex items-baseline gap-1 text-4xl md:text-5xl font-light text-verde-ivory">
                {stat.prefix && <span>{stat.prefix}</span>}
                <span
                  className="verde-stat-number verde-text-gradient font-normal"
                  data-target={stat.value}
                >
                  0
                </span>
                <span className="text-xl md:text-2xl text-verde-gold font-light">
                  {stat.suffix}
                </span>
              </div>
              <p className="mt-3 text-sm font-medium text-verde-ivory">
                {stat.label}
              </p>
              <p className="mt-1 text-xs text-verde-ivory/55 leading-relaxed">
                {stat.note}
              </p>
            </div>
          ))}
        </div>

        {/* 3 Core Craft Pillars */}
        <div className="verde-craft-grid grid grid-cols-1 md:grid-cols-3 gap-6">
          {product.features.map((feature, index) => {
            const Icon = featureIcons[index % featureIcons.length];
            const accentColor =
              feature.accent === 'gold'
                ? 'text-verde-gold border-verde-gold/30 bg-verde-gold/10'
                : feature.accent === 'ivory'
                  ? 'text-verde-ivory border-verde-ivory/30 bg-verde-ivory/10'
                  : 'text-verde-apple border-verde-apple/30 bg-verde-apple/10';

            return (
              <div
                key={feature.id}
                className="verde-craft-card group rounded-3xl verde-glass p-7 md:p-8 transition-all duration-500 hover:-translate-y-1.5 hover:border-verde-apple/35"
              >
                <div className="flex items-center justify-between mb-6">
                  <span className="verde-eyebrow text-verde-ivory/55">
                    {feature.eyebrow}
                  </span>
                  <span
                    className={`inline-flex h-10 w-10 items-center justify-center rounded-full border ${accentColor}`}
                  >
                    <Icon className="h-4 w-4" />
                  </span>
                </div>
                <h3 className="text-xl md:text-2xl font-light text-verde-ivory mb-3 group-hover:text-verde-gold transition-colors">
                  {feature.title}
                </h3>
                <p className="text-sm text-verde-ivory/70 font-light leading-relaxed">
                  {feature.description}
                </p>
              </div>
            );
          })}
        </div>

        {/* Specifications & Sommelier Tasting Notes */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          {/* Technical Bottle Specs */}
          <div className="lg:col-span-6 rounded-3xl border border-verde-ivory/10 bg-verde-emerald/25 p-7 md:p-9">
            <span className="verde-eyebrow text-verde-gold block mb-5">
              Vessel & Batch Specifications
            </span>
            <div className="divide-y divide-verde-ivory/10">
              {product.detailsSection.specs.map((spec) => (
                <div
                  key={spec.label}
                  className="py-4 first:pt-0 last:pb-0 flex flex-col sm:flex-row sm:items-baseline sm:justify-between gap-1.5"
                >
                  <div>
                    <span className="text-xs uppercase tracking-[0.2em] text-verde-ivory/50 block">
                      {spec.label}
                    </span>
                    <span className="text-xs text-verde-ivory/55">
                      {spec.detail}
                    </span>
                  </div>
                  <span className="text-sm md:text-base font-medium text-verde-ivory sm:text-right">
                    {spec.value}
                  </span>
                </div>
              ))}
            </div>
          </div>

          {/* Tasting Progression */}
          <div className="lg:col-span-6 rounded-3xl verde-glass-gold p-7 md:p-9 flex flex-col justify-between">
            <div>
              <div className="flex items-center gap-2.5 mb-5">
                <Wine className="h-4 w-4 text-verde-gold" />
                <span className="verde-eyebrow text-verde-gold">
                  Sensory Tasting Progression
                </span>
              </div>

              <div className="space-y-5">
                {product.detailsSection.tastingNotes.map((note, idx) => (
                  <div
                    key={note.stage}
                    className="relative pl-6 border-l border-verde-gold/35"
                  >
                    <span className="absolute -left-[5px] top-1.5 h-2.5 w-2.5 rounded-full bg-verde-gold" />
                    <div className="flex items-center gap-2.5">
                      <span className="text-[11px] uppercase tracking-[0.2em] text-verde-apple">
                        0{idx + 1} · {note.stage}
                      </span>
                    </div>
                    <h4 className="text-lg font-light text-verde-ivory mt-0.5">
                      {note.profile}
                    </h4>
                    <p className="text-xs md:text-sm text-verde-ivory/70 font-light mt-1">
                      {note.description}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
