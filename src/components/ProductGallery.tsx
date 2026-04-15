"use client";

import { useState } from "react";
import { ProductImage } from "@/types";
import { cn } from "@/lib/utils";

interface ProductGalleryProps {
  images: ProductImage[];
  name: string;
}

export function ProductGallery({ images, name }: ProductGalleryProps) {
  const [activeImage, setActiveImage] = useState(0);

  if (images.length === 0) {
    return (
      <div className="aspect-square bg-muted rounded-2xl flex items-center justify-center border border-border italic text-muted-foreground uppercase tracking-widest text-xs">
        No images available
      </div>
    );
  }

  return (
    <div className="flex flex-col gap-6">
      {/* Main Image */}
      <div className="aspect-square relative overflow-hidden bg-white/50 rounded-2xl border border-border shadow-xl shadow-primary/5 flex items-center justify-center p-8 lg:p-12">
        <img
          src={images[activeImage].url}
          alt={name}
          className="w-full h-full object-contain transition-all duration-700 hover:scale-105"
        />
        <div className="absolute bottom-6 right-6 bg-background/80 backdrop-blur-md px-4 py-2 rounded-full border border-border text-[10px] font-black uppercase tracking-widest text-muted-foreground">
          {activeImage + 1} / {images.length}
        </div>
      </div>

      {/* Thumbnails */}
      {images.length > 1 && (
        <div className="grid grid-cols-4 md:grid-cols-6 gap-4">
          {images.map((img, idx) => (
            <button
              key={img.id}
              onClick={() => setActiveImage(idx)}
              className={cn(
                "aspect-square relative rounded-xl overflow-hidden border transition-all duration-300",
                activeImage === idx
                  ? "border-primary ring-2 ring-primary/20 scale-95"
                  : "border-border hover:border-primary/50"
              )}
            >
              <img
                src={img.url}
                alt={`${name} thumbnail ${idx + 1}`}
                className={cn(
                  "w-full h-full object-cover transition-opacity duration-500",
                  activeImage === idx ? "opacity-100" : "opacity-60"
                )}
              />
            </button>
          ))}
        </div>
      )}
    </div>
  );
}
