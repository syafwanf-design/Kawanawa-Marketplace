"use client";

import Link from "next/link";
import { Menu, X } from "lucide-react";
import { useState } from "react";

export function Navigation() {
  const [isOpen, setIsOpen] = useState(false);

  const navLinks = [
    { name: "Motorcycles", href: "/motorcycles" },
    { name: "Sports", href: "/sports" },
    { name: "Watches", href: "/watches" },
  ];

  return (
    <nav className="fixed top-0 w-full z-50 bg-background/80 backdrop-blur-md border-b border-border shadow-sm">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          {/* Logo */}
          <Link href="/" className="flex items-center gap-1 group">
             <div className="flex items-center justify-center p-2 rounded-xl bg-primary/5 border border-primary/10 group-hover:border-primary/30 transition-all duration-500">
               <img 
                 src="/brand/logo.png" 
                 alt="KAWANAWA" 
                 className="w-8 h-8 object-contain group-hover:scale-110 transition-transform duration-500" 
               />
             </div>
          </Link>

          {/* Desktop Nav */}
          <div className="hidden md:flex items-center space-x-12">
            {navLinks.map((link) => (
              <Link
                key={link.name}
                href={link.href}
                className="text-[10px] uppercase tracking-[0.3em] text-muted-foreground hover:text-primary transition-colors font-black"
              >
                {link.name}
              </Link>
            ))}
          </div>

          {/* Right Icons */}
          <div className="flex items-center space-x-6">
            <Link 
              href="/admin" 
              className="hidden md:block text-[9px] uppercase tracking-[0.2em] border border-primary/20 bg-primary/5 text-primary px-6 py-2.5 hover:bg-primary hover:text-primary-foreground transition-all duration-300 font-black rounded-md"
            >
              Curator Portal
            </Link>
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="md:hidden text-neutral-400"
            >
              {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      {isOpen && (
        <div className="md:hidden bg-background border-t border-border p-6 animate-in slide-in-from-top duration-300">
          <div className="flex flex-col space-y-6">
            {navLinks.map((link) => (
              <Link
                key={link.name}
                href={link.href}
                onClick={() => setIsOpen(false)}
                className="text-[10px] uppercase tracking-[0.3em] font-black text-muted-foreground hover:text-primary"
              >
                {link.name}
              </Link>
            ))}
            <Link 
              href="/admin" 
              onClick={() => setIsOpen(false)}
              className="text-[10px] uppercase tracking-[0.3em] font-black text-primary pt-4 border-t border-border"
            >
              Curator Portal
            </Link>
          </div>
        </div>
      )}
    </nav>
  );
}
