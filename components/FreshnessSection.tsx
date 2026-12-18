'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { Sun, Wind, Sparkles, Film } from 'lucide-react';
import type { Product } from '@/data/products';

interface FreshnessSectionProps {
  product: Product;
}

export default function FreshnessSection({ product }: FreshnessSectionProps) {
  const { freshnessSection } = product;

  return (
    <section
      id="freshness"
      className="relative scroll-mt-24 py-24 md:py-36 px-6 md:px-12 lg:px-20 overflow-hidden"
      style={{
        background:
          'linear-gradient(180deg, #050806 0%, #0B2419 42%, #123D2B 68%, #050806 100%)',
      }}
    >
      {/* Atmospheric Orchard Glow */}
      <div
        aria-hidden="true"
        className="verde-glow-orb absolute top-16 right-0 h-[480px] w-[480px]"
      />

      <div className="relative mx-auto max-w-7xl">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          {/* Left Narrative Column */}
          <motion.div
            initial={{ opacity: 0, y: 28 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.08 }}
            transition={{ duration: 0.75 }}
            className="lg:col-span-6 space-y-6"
          >
            <div className="inline-flex items-center gap-2 rounded-full border border-verde-apple/30 bg-verde-black/40 px-4 py-1.5 backdrop-blur-md">
              <Sun className="h-3.5 w-3.5 text-verde-apple" />
              <span className="verde-eyebrow text-verde-apple">
                {freshnessSection.eyebrow}
              </span>
            </div>

            <h2 className="verde-subheadline font-light text-verde-ivory">
              {freshnessSection.title}
            </h2>

            <p className="text-base md:text-lg text-verde-ivory/85 font-light leading-relaxed">
              {freshnessSection.subtitle}
            </p>

            <blockquote className="border-l-2 border-verde-gold/60 pl-5 py-1 text-sm md:text-base italic text-verde-ivory/70">
              “{freshnessSection.narrative}”
            </blockquote>

            {/* Sensory Balance Bars */}
            <div className="pt-4 space-y-4">
              <div className="flex items-center gap-2 text-xs uppercase tracking-[0.22em] text-verde-gold">
                <Wind className="h-3.5 w-3.5" />
                <span>Palate Signature</span>
              </div>

              {freshnessSection.sensoryMetrics.map((metric, idx) => (
                <div key={metric.name} className="space-y-1.5">
                  <div className="flex items-center justify-between text-xs md:text-sm">
                    <span className="text-verde-ivory font-medium">
                      {metric.name}
                    </span>
                    <span className="text-verde-ivory/60">{metric.caption}</span>
                  </div>
                  <div className="h-1.5 w-full overflow-hidden rounded-full bg-verde-black/60 border border-verde-ivory/10">
                    <motion.div
                      initial={{ width: 0 }}
                      whileInView={{ width: `${metric.score}%` }}
                      viewport={{ once: true, amount: 0.4 }}
                      transition={{
                        duration: 1.1,
                        delay: idx * 0.15,
                        ease: 'easeOut',
                      }}
                      className="h-full rounded-full bg-gradient-to-r from-verde-apple via-verde-gold to-verde-ivory"
                    />
                  </div>
                </div>
              ))}
            </div>
          </motion.div>

          {/* Right Orchard Pillars & Reveal Film */}
          <div className="lg:col-span-6 space-y-5">
            {/* Commercial Assembly Reveal Video */}
            <motion.div
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{ duration: 0.7 }}
              className="group relative overflow-hidden rounded-3xl border border-verde-gold/25 bg-verde-black shadow-verde-glow"
            >
              <video
                src="/images/verde/reveal.mp4"
                poster="/images/verde/hero-bottle.webp"
                autoPlay
                loop
                muted
                playsInline
                preload="metadata"
                aria-label="VERDÉ Apple Juice Assembly Reveal Film"
                className="aspect-video w-full object-cover"
              />
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 bg-gradient-to-t from-verde-black/85 via-transparent to-verde-black/30"
              />
              <div className="absolute bottom-4 left-5 right-5 flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <Film className="h-3.5 w-3.5 text-verde-gold" />
                  <span className="verde-eyebrow text-verde-ivory/90">
                    Studio Assembly Film
                  </span>
                </div>
                <span className="rounded-full border border-verde-ivory/20 bg-verde-black/60 px-3 py-1 text-[10px] uppercase tracking-[0.2em] text-verde-apple backdrop-blur-md">
                  First Press
                </span>
              </div>
            </motion.div>

            {freshnessSection.pillars.map((pillar, idx) => (
              <motion.div
                key={pillar.index}
                initial={{ opacity: 0, x: 28 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, amount: 0.25 }}
                transition={{ duration: 0.65, delay: idx * 0.12 }}
                className="group rounded-3xl verde-glass p-7 md:p-8 transition-all duration-300 hover:border-verde-gold/40"
              >
                <div className="flex items-start gap-5">
                  <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl border border-verde-gold/35 bg-verde-gold/10 text-sm font-medium text-verde-gold">
                    {pillar.index}
                  </div>
                  <div>
                    <h3 className="text-xl font-light text-verde-ivory group-hover:text-verde-gold transition-colors flex items-center gap-2">
                      {pillar.title}
                      <Sparkles className="h-3.5 w-3.5 text-verde-apple opacity-0 group-hover:opacity-100 transition-opacity" />
                    </h3>
                    <p className="mt-2 text-sm text-verde-ivory/70 font-light leading-relaxed">
                      {pillar.description}
                    </p>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
