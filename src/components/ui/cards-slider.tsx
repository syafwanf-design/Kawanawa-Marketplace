"use client";

import { Badge } from "@/components/ui/badge";
import { Card } from "@/components/ui/card";
import { animate, motion, useMotionValue } from "framer-motion";
import { ChevronLeft, ChevronRight, Eye } from "lucide-react";
import { useEffect, useRef, useState, useCallback } from "react";
import { Product } from "@/types";
import { formatCurrency, cn } from "@/lib/utils";
import Link from "next/link";
import { toggleSoldStatus, deleteProduct } from "@/app/actions/products";

interface ProductSliderProps {
  products: Product[];
  isAdmin?: boolean;
}

export function ProductSlider({ products, isAdmin }: ProductSliderProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const [width, setWidth] = useState(0);
  const x = useMotionValue(0);

  useEffect(() => {
    if (containerRef.current) {
      const scrollWidth = containerRef.current.scrollWidth;
      const offsetWidth = containerRef.current.offsetWidth;
      setWidth(Math.max(0, scrollWidth - offsetWidth));
    }
  }, [products]);

  const scrollTo = useCallback((direction: "left" | "right") => {
    const currentX = x.get();
    const containerWidth = containerRef.current?.offsetWidth || 0;
    const scrollAmount = containerWidth * 0.8;

    let newX = direction === "left" ? currentX + scrollAmount : currentX - scrollAmount;

    newX = Math.max(Math.min(newX, 0), -width);

    animate(x, newX, {
      type: "spring",
      stiffness: 300,
      damping: 30,
      mass: 1,
    });
  }, [width, x]);

  if (products.length === 0) return null;

  return (
    <div className="w-full relative group/slider">
      {/* Navigation Arrows */}
      {width > 0 && (
        <>
          <div className="absolute top-1/2 -translate-y-1/2 -left-4 z-30 opacity-0 group-hover/slider:opacity-100 transition-opacity duration-300 pointer-events-none">
            <button
              onClick={() => scrollTo("left")}
              className="h-12 w-12 rounded-full bg-background/80 backdrop-blur-md border border-border shadow-lg flex items-center justify-center hover:bg-primary hover:text-primary-foreground hover:scale-110 transition-all active:scale-95 pointer-events-auto"
              aria-label="Scroll left"
            >
              <ChevronLeft className="w-6 h-6" />
            </button>
          </div>
          <div className="absolute top-1/2 -translate-y-1/2 -right-4 z-30 opacity-0 group-hover/slider:opacity-100 transition-opacity duration-300 pointer-events-none">
            <button
              onClick={() => scrollTo("right")}
              className="h-12 w-12 rounded-full bg-background/80 backdrop-blur-md border border-border shadow-lg flex items-center justify-center hover:bg-primary hover:text-primary-foreground hover:scale-110 transition-all active:scale-95 pointer-events-auto"
              aria-label="Scroll right"
            >
              <ChevronRight className="w-6 h-6" />
            </button>
          </div>
        </>
      )}

      <motion.div
        ref={containerRef}
        className="cursor-grab active:cursor-grabbing overflow-hidden px-4 py-8 -mx-4 -my-8"
        whileTap={{ cursor: "grabbing" }}
      >
        <motion.div
          drag="x"
          dragConstraints={{ right: 0, left: -width }}
          dragElastic={0.1}
          style={{ x }}
          className="flex gap-8"
        >
          {products.map((product) => (
            <motion.div
              key={product.id}
              className="min-w-[320px] max-w-[320px] h-[480px] flex flex-col"
              whileHover={{ y: -8, transition: { duration: 0.3 } }}
            >
              <Card className="group relative flex-1 flex flex-col overflow-hidden rounded-3xl border-border/50 bg-card/50 backdrop-blur-xl transition-all duration-500 hover:border-primary/40 hover:shadow-2xl hover:shadow-primary/5">
                
                {/* Image Section */}
                <div className="relative h-64 overflow-hidden bg-muted">
                  {product.images?.[0] ? (
                    <motion.img
                      src={product.images[0].url}
                      alt={product.name}
                      className={cn(
                        "h-full w-full object-cover transition-all duration-1000",
                        product.isSold ? "grayscale opacity-40 group-hover:scale-105" : "group-hover:scale-110"
                      )}
                    />
                  ) : (
                    <div className="h-full w-full flex items-center justify-center text-muted-foreground uppercase tracking-widest font-black text-[10px]">No Data</div>
                  )}
                  
                  <div className="absolute inset-0 bg-gradient-to-t from-background/90 via-transparent to-transparent opacity-60" />

                  <div className="absolute top-4 left-4">
                    <Badge
                      variant="secondary"
                      className="bg-background/80 backdrop-blur-md border-border/50 text-[9px] font-black uppercase tracking-widest px-3 py-1 text-primary"
                    >
                      {product.segment}
                    </Badge>
                  </div>

                  {product.isSold && (
                    <div className="absolute inset-0 flex items-center justify-center">
                      <div className="bg-background/80 backdrop-blur-md border-2 border-destructive text-destructive px-5 py-2 text-[10px] font-black uppercase tracking-[0.4em] transform -rotate-12 shadow-xl">
                        Acquired
                      </div>
                    </div>
                  )}

                  {/* Hover Overlay Action (Only for non-admin) */}
                  {!isAdmin && !product.isSold && (
                    <div className="absolute inset-0 flex items-center justify-center bg-black/10 backdrop-blur-[2px] opacity-0 transition-opacity duration-300 group-hover:opacity-100">
                      <Link href={`/products/${product.id}`}>
                        <motion.button
                          whileHover={{ scale: 1.05 }}
                          whileTap={{ scale: 0.95 }}
                          className="flex items-center gap-2 rounded-full bg-primary px-8 py-3 text-[10px] font-black tracking-widest uppercase text-primary-foreground shadow-2xl shadow-primary/40"
                        >
                          View Artifact
                        </motion.button>
                      </Link>
                    </div>
                  )}
                </div>

                {/* Content Section */}
                <div className="p-6 flex flex-col flex-1 gap-6">
                  <div className="flex flex-col gap-3">
                    <div className="flex justify-between items-start gap-4">
                      <h3 className="text-sm font-black uppercase tracking-wider text-foreground transition-colors group-hover:text-primary leading-tight">
                        {product.name}
                      </h3>
                      <div className="flex flex-col items-end shrink-0">
                        <span className="text-xs font-mono font-bold text-primary">
                          {formatCurrency(product.price)}
                        </span>
                      </div>
                    </div>
                  </div>

                  {/* Stats / Metadata */}
                  <div className="flex items-center gap-4">
                    <div className="flex items-center gap-2 text-[9px] font-bold text-muted-foreground uppercase tracking-widest">
                      <Eye className="w-3 h-3 text-primary/60" />
                      {product.views || 0} Views
                    </div>
                  </div>

                  {/* Actions Layer (Only for Admin) */}
                  {isAdmin && (
                    <div className="pt-6 mt-auto border-t border-border/30">
                      <div className="grid grid-cols-2 gap-3">
                        <form action={toggleSoldStatus.bind(null, product.id)} className="col-span-2">
                          <button 
                            type="submit" 
                            className={cn(
                              "w-full py-3 text-[9px] font-black uppercase tracking-[0.2em] transition-all duration-300 border rounded-md font-sans",
                              product.isSold ? 'border-emerald-600/40 text-emerald-600 hover:bg-emerald-600/10' : 'border-border text-muted-foreground hover:border-primary/40 hover:text-primary'
                            )}
                          >
                            {product.isSold ? 'Mark Available' : 'Mark Sold'}
                          </button>
                        </form>
                        
                        <Link 
                          href={`/admin/edit/${product.id}`}
                          className="text-center py-2 text-[9px] font-black uppercase tracking-[0.2em] border border-border text-muted-foreground hover:border-primary hover:text-primary transition-all duration-300 rounded-md font-sans"
                        >
                          Edit
                        </Link>

                        <form action={deleteProduct.bind(null, product.id)} className="col-span-1">
                          <button 
                            type="submit" 
                            className="w-full py-2 text-[9px] font-black uppercase tracking-[0.2em] border border-border text-muted-foreground hover:border-destructive hover:text-destructive transition-all duration-300 rounded-md font-sans"
                          >
                            Delete
                          </button>
                        </form>
                      </div>
                    </div>
                  )}
                  
                  {!isAdmin && !product.isSold && (
                     <div className="mt-auto pt-4">
                        <Link href={`/products/${product.id}`} className="w-full flex items-center justify-center py-4 border border-primary/20 bg-primary/5 text-primary text-[9px] font-black uppercase tracking-[0.3em] rounded-xl hover:bg-primary hover:text-primary-foreground transition-all duration-500">
                           Initialize Negotiation
                        </Link>
                     </div>
                  )}
                </div>
              </Card>
            </motion.div>
          ))}
        </motion.div>
      </motion.div>
    </div>
  );
}
