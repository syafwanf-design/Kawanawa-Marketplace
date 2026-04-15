"use client";

import { useState } from "react";
import { submitOffer } from "@/app/actions/products";
import { formatCurrency } from "@/lib/utils";

interface NegotiationFormProps {
  productId: string;
  basePrice: number;
  minPrice: number;
}

export function NegotiationForm({ productId, basePrice, minPrice }: NegotiationFormProps) {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [success, setSuccess] = useState(false);
  const [error, setError] = useState<string | null>(null);

  async function handleSubmit(formData: FormData) {
    setIsSubmitting(true);
    setError(null);
    
    try {
      const result = await submitOffer(formData) as { success?: boolean; error?: string };
      if (result.error) {
        setError(result.error);
      } else {
        setSuccess(true);
      }
    } catch {
      setError("Something went wrong. Please try again.");
    } finally {
      setIsSubmitting(false);
    }
  }

  if (success) {
    return (
      <div className="bg-primary/5 border border-primary/20 p-8 rounded-2xl text-center">
        <h3 className="text-xl font-serif font-black uppercase text-primary mb-4 tracking-widest">Negotiation Initialized</h3>
        <p className="text-muted-foreground text-sm uppercase tracking-widest leading-relaxed">
          Your proposal has been submitted to the vault. <br/>A curator will contact you shortly.
        </p>
      </div>
    );
  }

  return (
    <div className="bg-card border border-border p-8 md:p-10 rounded-2xl shadow-xl shadow-primary/5">
      <div className="flex flex-col gap-2 mb-10">
        <h2 className="text-2xl font-serif font-black uppercase tracking-widest text-foreground">Negotiate Terms</h2>
        <div className="h-px w-20 bg-primary/30"></div>
      </div>
      
      <form action={handleSubmit} className="flex flex-col gap-8">
        <input type="hidden" name="productId" value={productId} />
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          <div className="flex flex-col gap-3">
            <label className="text-[10px] font-black uppercase tracking-[0.3em] text-muted-foreground">Your Name</label>
            <input 
              name="name" 
              type="text" 
              required 
              placeholder="Identity"
              className="bg-muted/30 border border-border px-5 py-4 rounded-xl text-foreground focus:outline-none focus:border-primary transition-all placeholder:text-muted-foreground/30 font-mono"
            />
          </div>
          <div className="flex flex-col gap-3">
            <label className="text-[10px] font-black uppercase tracking-[0.3em] text-muted-foreground">Phone Number</label>
            <input 
              name="phone" 
              type="tel" 
              required 
              placeholder="+0 000 000 0000"
              className="bg-muted/30 border border-border px-5 py-4 rounded-xl text-foreground focus:outline-none focus:border-primary transition-all placeholder:text-muted-foreground/30 font-mono"
            />
          </div>
        </div>

        <div className="flex flex-col gap-3">
          <div className="flex justify-between items-end">
            <label className="text-[10px] font-black uppercase tracking-[0.3em] text-muted-foreground">Proposed Offer</label>
            <span className="text-[10px] font-bold text-primary/60 uppercase tracking-widest italic">Min. Acceptable: {formatCurrency(minPrice)}</span>
          </div>
          <div className="relative">
            <span className="absolute left-5 top-1/2 -translate-y-1/2 text-primary font-bold">Rp</span>
            <input 
              name="price" 
              type="number" 
              step="any"
              min={minPrice}
              required 
              placeholder={basePrice.toString()}
              className="bg-muted/30 border border-border w-full pl-12 pr-5 py-5 rounded-xl text-foreground focus:outline-none focus:border-primary transition-all font-mono font-bold text-xl"
            />
          </div>
        </div>

        {error && <p className="text-destructive text-[10px] font-black uppercase tracking-widest text-center">{error}</p>}

        <button 
          type="submit" 
          disabled={isSubmitting}
          className="w-full bg-primary text-primary-foreground py-5 rounded-xl font-black uppercase tracking-[0.4em] text-xs hover:bg-primary/90 transition-all shadow-lg shadow-primary/20 disabled:opacity-50 disabled:cursor-not-allowed"
        >
          {isSubmitting ? "Transmitting Proposal..." : "Submit Proposal"}
        </button>
      </form>
    </div>
  );
}
