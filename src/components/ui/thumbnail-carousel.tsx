"use client";

import React, { useEffect, useRef, useState } from 'react';
import { motion, useMotionValue, animate } from 'framer-motion';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { cn } from "@/lib/utils";

interface ThumbnailCarouselItem {
  id: string | number;
  url: string;
  title?: string;
}

interface ThumbnailCarouselProps {
  items: ThumbnailCarouselItem[];
  className?: string;
}

const FULL_WIDTH_PX = 120;
const COLLAPSED_WIDTH_PX = 40;
const GAP_PX = 8;
const MARGIN_PX = 4;

function Thumbnails({ items, index, setIndex }: { items: ThumbnailCarouselItem[], index: number, setIndex: (i: number) => void }) {
  const thumbnailsRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (thumbnailsRef.current) {
      let scrollPosition = 0;
      for (let i = 0; i < index; i++) {
        scrollPosition += COLLAPSED_WIDTH_PX + GAP_PX;
      }

      scrollPosition += MARGIN_PX;

      const containerWidth = thumbnailsRef.current.offsetWidth;
      const centerOffset = containerWidth / 2 - FULL_WIDTH_PX / 2;
      scrollPosition -= centerOffset;

      thumbnailsRef.current.scrollTo({
        left: scrollPosition,
        behavior: 'smooth',
      });
    }
  }, [index]);

  return (
    <div
      ref={thumbnailsRef}
      className='overflow-x-auto no-scrollbar py-4'
    >
      <div className='flex gap-2 h-24 items-center' style={{ width: 'fit-content' }}>
        {items.map((item, i) => (
          <motion.button
            key={item.id}
            onClick={() => setIndex(i)}
            initial={false}
            animate={i === index ? 'active' : 'inactive'}
            variants={{
              active: {
                width: FULL_WIDTH_PX,
                marginLeft: MARGIN_PX,
                marginRight: MARGIN_PX,
                scale: 1.05,
                opacity: 1,
              },
              inactive: {
                width: COLLAPSED_WIDTH_PX,
                marginLeft: 0,
                marginRight: 0,
                scale: 1,
                opacity: 0.5,
              },
            }}
            transition={{ duration: 0.3, ease: 'easeOut' }}
            className={cn(
              'relative shrink-0 h-full overflow-hidden rounded-xl border border-border shadow-sm transition-opacity hover:opacity-100',
              i === index ? "ring-2 ring-primary ring-offset-2 ring-offset-background" : ""
            )}
          >
            <img
              src={item.url}
              alt={item.title || ""}
              className='w-full h-full object-cover pointer-events-none select-none'
              draggable={false}
            />
          </motion.button>
        ))}
      </div>
    </div>
  );
}

export function ThumbnailCarousel({ items, className }: ThumbnailCarouselProps) {
  const [index, setIndex] = useState(0);
  const [isDragging, setIsDragging] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);

  const x = useMotionValue(0);

  useEffect(() => {
    if (!isDragging && containerRef.current) {
      const containerWidth = containerRef.current.offsetWidth || 1;
      const targetX = -index * containerWidth;

      animate(x, targetX, {
        type: 'spring',
        stiffness: 300,
        damping: 30,
      });
    }
  }, [index, x, isDragging]);

  if (!items || items.length === 0) return null;

  return (
    <div className={cn('w-full flex flex-col gap-6', className)}>
      <div className='flex flex-col gap-3 relative group'>
        {/* Main Carousel */}
        <div className='relative overflow-hidden rounded-3xl bg-card border border-border shadow-2xl' ref={containerRef}>
          <motion.div
            className='flex'
            drag='x'
            dragElastic={0.2}
            dragMomentum={false}
            onDragStart={() => setIsDragging(true)}
            onDragEnd={(e, info) => {
              setIsDragging(false);
              const containerWidth = containerRef.current?.offsetWidth || 1;
              const offset = info.offset.x;
              const velocity = info.velocity.x;

              let newIndex = index;

              if (Math.abs(velocity) > 500) {
                newIndex = velocity > 0 ? index - 1 : index + 1;
              }
              else if (Math.abs(offset) > containerWidth * 0.3) {
                newIndex = offset > 0 ? index - 1 : index + 1;
              }

              newIndex = Math.max(0, Math.min(items.length - 1, newIndex));
              setIndex(newIndex);
            }}
            style={{ x }}
          >
            {items.map((item) => (
              <div key={item.id} className='shrink-0 w-full h-[300px] md:h-[500px]'>
                <img
                  src={item.url}
                  alt={item.title || ""}
                  className='w-full h-full object-cover select-none pointer-events-none'
                  draggable={false}
                />
              </div>
            ))}
          </motion.div>

          {/* Previous Button */}
          <button
            disabled={index === 0}
            onClick={() => setIndex((i) => Math.max(0, i - 1))}
            className={cn(
              "absolute left-6 top-1/2 -translate-y-1/2 w-12 h-12 rounded-full flex items-center justify-center shadow-xl transition-all z-10 bg-background/80 backdrop-blur-md border border-border text-foreground hover:scale-110 active:scale-95 group-hover:opacity-100 opacity-0 md:group-hover:opacity-100",
              index === 0 ? 'hidden' : 'flex'
            )}
          >
            <ChevronLeft className="w-6 h-6" />
          </button>

          {/* Next Button */}
          <button
            disabled={index === items.length - 1}
            onClick={() => setIndex((i) => Math.min(items.length - 1, i + 1))}
            className={cn(
              "absolute right-6 top-1/2 -translate-y-1/2 w-12 h-12 rounded-full flex items-center justify-center shadow-xl transition-all z-10 bg-background/80 backdrop-blur-md border border-border text-foreground hover:scale-110 active:scale-95 group-hover:opacity-100 opacity-0 md:group-hover:opacity-100",
              index === items.length - 1 ? 'hidden' : 'flex'
            )}
          >
            <ChevronRight className="w-6 h-6" />
          </button>

          {/* Image Counter */}
          <div className='absolute bottom-6 left-1/2 -translate-x-1/2 bg-background/80 backdrop-blur-md text-foreground border border-border px-4 py-1.5 rounded-full text-xs font-mono font-bold shadow-lg uppercase tracking-widest'>
            {index + 1} / {items.length}
          </div>
        </div>

        <Thumbnails items={items} index={index} setIndex={setIndex} />
      </div>
    </div>
  );
}
