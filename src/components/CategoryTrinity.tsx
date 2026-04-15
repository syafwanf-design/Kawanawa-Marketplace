"use client";

import React from "react";

const trinityData = [
  {
    title: "MOTORSPORT",
    subtitle: "The Thrill of Precision",
    description: "Engineering excellence meets raw kinetic power. Our curated motorsport collection is dedicated to those who define their success through the roar of a high-performance engine and the surgical precision of every apex. Experience gravity-defying mechanics designed for the ultimate adrenaline pursuit.",
    image: "/motorsport_trinity_1776136494217.png",
    stat: "PERFORMANCE"
  },
  {
    title: "HOROLOGY",
    subtitle: "The Essence of Time",
    description: "More than just mechanics, it is a living legacy on your wrist. Discover timepieces that bridge the gap between architectural engineering and timeless artistic expression. From tourbillons to perpetual calendars, we curate only the pinnacle of watchmaking mastery.",
    image: "/horology_trinity_1776136517606.png",
    stat: "ENGINEERING"
  },
  {
    title: "PERFORMANCE",
    subtitle: "The Pursuit of Greatness",
    description: "Professional-grade equipment for the high-performing individual. Gear designed for peak human potential, enabling you to transcend physical limits with the world's most advanced materials and ergonomic masterworks. Because victory is built on what you use.",
    image: "/performance_trinity_1776136540919.png",
    stat: "DEDICATION"
  }
];

export function CategoryTrinity() {
  return (
    <section className="bg-neutral-900 py-24 px-6 overflow-hidden">
      <div className="max-w-7xl mx-auto flex flex-col gap-32">
        <div className="flex flex-col gap-4 text-center mb-12">
          <h2 className="text-sm font-black tracking-[0.5em] text-neutral-500 uppercase">The Defining Elements</h2>
          <p className="text-3xl md:text-5xl font-black text-white uppercase tracking-tighter">The Trinity of KAWANAWA</p>
        </div>

        {trinityData.map((item, index) => (
          <div 
            key={index} 
            className={`flex flex-col ${index % 2 === 0 ? 'md:flex-row' : 'md:flex-row-reverse'} items-center gap-12 md:gap-24 opacity-0 animate-in fade-in slide-in-from-bottom-12 duration-1000 fill-mode-forwards`}
            style={{ animationDelay: `${index * 200}ms` }}
          >
            <div className="relative w-full md:w-1/2 aspect-square group overflow-hidden rounded-2xl border border-neutral-800">
              <img 
                src={item.image} 
                alt={item.title} 
                className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-110"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent opacity-60" />
              <div className="absolute bottom-6 left-6 flex flex-col gap-1">
                <span className="text-[10px] font-black tracking-[0.3em] text-white/50 uppercase">Stat Profile</span>
                <span className="text-xs font-black tracking-widest text-white uppercase">{item.stat}</span>
              </div>
            </div>

            <div className="w-full md:w-1/2 flex flex-col gap-6">
              <div className="flex flex-col gap-2">
                <span className="text-[10px] font-black tracking-[0.4em] text-neutral-500 uppercase italic">Chapter {index + 1}</span>
                <h3 className="text-5xl md:text-7xl font-black text-white uppercase tracking-tighter leading-none">{item.title}</h3>
                <p className="text-lg font-bold text-neutral-400 uppercase tracking-widest">{item.subtitle}</p>
              </div>
              <p className="text-neutral-500 text-sm leading-relaxed max-w-md font-medium tracking-wide">
                {item.description}
              </p>
              <div className="h-px w-24 bg-gradient-to-r from-neutral-800 to-transparent mt-4" />
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
