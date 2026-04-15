import React from "react";
import { SparklesCore } from "@/components/ui/sparkles";
import { CategoryTrinity } from "@/components/CategoryTrinity";
import { GridPattern } from "@/components/ui/grid-pattern";
import { cn } from "@/lib/utils";

export default function Home() {
  return (
    <div className="flex-1 w-full bg-background flex flex-col items-center justify-center overflow-x-hidden relative min-h-screen">
      <div className="flex flex-col items-center justify-center min-h-[90vh] w-full relative">
        <div className="absolute inset-x-0 top-0 h-40 bg-gradient-to-b from-background to-transparent z-10" />
        <div className="absolute inset-0 z-0">
          <GridPattern
            width={40}
            height={40}
            x={-1}
            y={-1}
            strokeDasharray={"4 2"}
            className={cn(
               "fill-primary/5 stroke-primary/10 [mask-image:radial-gradient(600px_circle_at_center,white,transparent)]",
            )}
          />
        </div>
        <h1 className="text-4xl md:text-[8rem] font-serif font-black tracking-[0.4em] text-foreground relative z-20 animate-in fade-in zoom-in duration-1000 pl-[0.4em]">
          KAWANAWA
        </h1>
        <div className="w-[40rem] h-40 relative -mt-4">
          {/* Gradients */}
          <div className="absolute inset-x-20 top-0 bg-gradient-to-r from-transparent via-primary/50 to-transparent h-[2px] w-3/4 blur-sm" />
          <div className="absolute inset-x-20 top-0 bg-gradient-to-r from-transparent via-primary/30 to-transparent h-px w-3/4" />
          <div className="absolute inset-x-60 top-0 bg-gradient-to-r from-transparent via-primary to-transparent h-[5px] w-1/4 blur-sm" />
          <div className="absolute inset-x-60 top-0 bg-gradient-to-r from-transparent via-primary to-transparent h-px w-1/4" />

          {/* Core component */}
          <SparklesCore
            background="transparent"
            minSize={0.4}
            maxSize={1.2}
            particleDensity={1200}
            className="w-full h-full"
            particleColor="#FFFFFF"
          />

          {/* Radial Gradient to prevent sharp edges */}
          <div className="absolute inset-0 w-full h-full bg-background [mask-image:radial-gradient(350px_200px_at_top,transparent_20%,white)]"></div>
        </div>
        
        <p className="z-20 text-muted-foreground max-w-lg text-center tracking-[0.2em] font-light text-xs md:text-sm uppercase leading-relaxed hidden sm:block">
          Tune your performance through our collections.
        </p>
      </div>

      <div className="w-full max-w-7xl mx-auto px-6 py-32 flex flex-col gap-12 items-center text-center">
        <div className="flex flex-col gap-4 max-w-3xl">
          <h2 className="text-sm font-black tracking-[0.6em] text-primary uppercase">The Archetype</h2>
          <h3 className="text-4xl md:text-6xl font-black text-foreground uppercase tracking-tighter leading-none">
            Defining the <span className="text-primary/60">Modern Pursuit</span>
          </h3>
        </div>
        <p className="text-muted-foreground text-lg md:text-xl font-light leading-relaxed max-w-2xl font-serif">
          Kawanawa is a sanctuary for the discerning man. We believe that true character is forged in the pursuit of precision, speed, and victory. Our collection isn&apos;t just inventory—it is an curation of the tools that define a man&apos;s journey toward greatness.
        </p>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 w-full mt-12">
          {[
            { title: "Precision", desc: "The calculated mastery of every second and every gear." },
            { title: "Adrenaline", desc: "The untamed power of machines built for the unconventional." },
            { title: "Legacy", desc: "Craftsmanship that transcends time and defines generations." }
          ].map((item, i) => (
            <div key={i} className="p-8 border border-border bg-card/50 backdrop-blur-sm rounded-2xl flex flex-col gap-3 group hover:border-primary/50 transition-all duration-500">
              <span className="text-primary font-black uppercase tracking-widest text-lg font-serif">{item.title}</span>
              <p className="text-muted-foreground text-xs uppercase tracking-widest leading-loose font-bold">{item.desc}</p>
            </div>
          ))}
        </div>
      </div>

      <div className="w-full">
        <CategoryTrinity />
      </div>
    </div>
  );
}
