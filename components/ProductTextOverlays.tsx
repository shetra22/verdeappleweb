'use client';

import React from 'react';
import {
  motion,
  useTransform,
  useReducedMotion,
  type MotionValue,
} from 'framer-motion';
import type { StoryBlock } from '@/data/products';

interface ProductTextOverlaysProps {
  storySections: StoryBlock[];
  scrollYProgress: MotionValue<number>;
}

interface OverlayItemProps {
  block: StoryBlock;
  scrollYProgress: MotionValue<number>;
  reducedMotion: boolean;
}

function OverlayChapter({
  block,
  scrollYProgress,
  reducedMotion,
}: OverlayItemProps) {
  const [start, end] = block.range;
  const fadeInEnd = start + (end - start) * 0.28;
  const fadeOutStart = end - (end - start) * 0.24;

  const opacity = useTransform(
    scrollYProgress,
    [start, fadeInEnd, fadeOutStart, end],
    [0, 1, 1, 0]
  );

  const yContainer = useTransform(
    scrollYProgress,
    [start, fadeInEnd, fadeOutStart, end],
    reducedMotion ? [0, 0, 0, 0] : [48, 0, 0, -40]
  );

  const yTitle = useTransform(
    scrollYProgress,
    [start, fadeInEnd, fadeOutStart, end],
    reducedMotion ? [0, 0, 0, 0] : [22, 0, 0, -18]
  );

  const ySubtitle = useTransform(
    scrollYProgress,
    [start, fadeInEnd, fadeOutStart, end],
    reducedMotion ? [0, 0, 0, 0] : [34, 0, 0, -24]
  );

  const alignClasses =
    block.align === 'left'
      ? 'items-center md:items-start justify-end md:justify-center pb-14 md:pb-0 md:pl-10 lg:pl-20 md:pr-6'
      : block.align === 'right'
        ? 'items-center md:items-end justify-end md:justify-center pb-14 md:pb-0 md:pr-10 lg:pr-20 md:pl-6'
        : 'items-center justify-end pb-14 md:pb-20 px-6';

  const textAlign =
    block.align === 'right'
      ? 'text-center md:text-right'
      : block.align === 'left'
        ? 'text-center md:text-left'
        : 'text-center';

  return (
    <motion.div
      style={{ opacity, y: yContainer }}
      className={`pointer-events-none absolute inset-0 z-20 flex flex-col px-5 ${alignClasses}`}
    >
      <div
        className={`w-full max-w-sm lg:max-w-[430px] rounded-3xl border border-verde-ivory/12 bg-verde-black/70 backdrop-blur-xl p-6 sm:p-7 md:p-8 shadow-2xl ${textAlign}`}
      >
        <div
          className={`flex items-center gap-3 mb-3.5 ${
            block.align === 'right'
              ? 'justify-center md:justify-end'
              : block.align === 'center'
                ? 'justify-center'
                : 'justify-center md:justify-start'
          }`}
        >
          <span className="inline-flex h-6 min-w-[24px] items-center justify-center rounded-full border border-verde-gold/45 bg-verde-gold/10 px-2 text-[10px] font-semibold tracking-wider text-verde-gold">
            {block.chapter}
          </span>
          <span className="text-[11px] font-medium uppercase tracking-[0.24em] text-verde-apple">
            {block.eyebrow}
          </span>
        </div>

        <motion.h2
          style={{ y: yTitle }}
          className="text-3xl sm:text-4xl lg:text-[2.85rem] font-bold tracking-tight text-verde-ivory leading-[1.02] mb-3"
        >
          {block.title}
        </motion.h2>

        <motion.p
          style={{ y: ySubtitle }}
          className="text-base sm:text-lg font-medium text-verde-gold tracking-tight mb-2.5"
        >
          {block.subtitle}
        </motion.p>

        <motion.p
          style={{ y: ySubtitle }}
          className="text-xs sm:text-sm text-verde-ivory/75 font-light leading-relaxed"
        >
          {block.body}
        </motion.p>
      </div>
    </motion.div>
  );
}

export default function ProductTextOverlays({
  storySections,
  scrollYProgress,
}: ProductTextOverlaysProps) {
  const prefersReducedMotion = useReducedMotion();

  return (
    <div
      aria-label="VERDÉ Story Narrative"
      className="pointer-events-none absolute inset-0 z-20"
    >
      {storySections.map((block) => (
        <OverlayChapter
          key={block.id}
          block={block}
          scrollYProgress={scrollYProgress}
          reducedMotion={Boolean(prefersReducedMotion)}
        />
      ))}
    </div>
  );
}
