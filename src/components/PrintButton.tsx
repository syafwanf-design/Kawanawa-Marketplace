"use client";

export function PrintButton() {
  return (
    <div className="fixed bottom-8 right-8 print:hidden flex gap-4">
      <button 
        onClick={() => window.print()}
        className="bg-black text-white px-8 py-3 rounded-full font-bold uppercase tracking-widest text-xs hover:bg-neutral-800 transition shadow-2xl"
      >
        Print Document
      </button>
    </div>
  );
}
