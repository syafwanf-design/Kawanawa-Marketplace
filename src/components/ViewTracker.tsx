"use client";

import { useEffect } from "react";
import { incrementProductView } from "@/app/actions/products";

export function ViewTracker({ productId }: { productId: string }) {
  useEffect(() => {
    // We use a small timeout or just run it to track the view
    // In a real app we might want to debounce this or use session storage to avoid double-counting
    const trackView = async () => {
       await incrementProductView(productId);
    };
    
    trackView();
  }, [productId]);

  return null; // This component renders nothing
}
