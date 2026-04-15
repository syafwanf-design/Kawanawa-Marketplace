import { getProductById } from "@/app/actions/products"
import { formatCurrency } from "@/lib/utils"
import { notFound } from "next/navigation"
import { PrintButton } from "@/components/PrintButton"
import { Product } from "@/types"

export default async function InvoicePage({ params }: { params: { id: string } }) {
  const product = await getProductById(params.id) as Product | null

  if (!product) {
    notFound()
  }

  const date = new Date().toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'long',
    day: 'numeric'
  })

  return (
    <div className="min-h-screen bg-white text-black p-8 md:p-20 font-serif">
      {/* Header */}
      <div className="flex justify-between items-start border-b-2 border-black pb-12 mb-12">
        <div>
          <h1 className="text-6xl font-black uppercase tracking-[0.2em] mb-4">ARKEN</h1>
          <p className="text-sm tracking-[0.4em] uppercase font-sans text-neutral-500">Premium Repository & Marketplace</p>
        </div>
        <div className="text-right font-sans">
          <p className="text-sm font-bold uppercase tracking-widest mb-1">Invoice / Certificate</p>
          <p className="text-xs text-neutral-500 uppercase tracking-widest">#{product.id.substring(0, 8).toUpperCase()}</p>
        </div>
      </div>

      {/* Main Content */}
      <div className="max-w-4xl mx-auto py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-20 mb-20 items-center">
          <div>
            <div className="mb-8">
              <label className="block text-[10px] uppercase tracking-[0.3em] text-neutral-400 font-sans mb-2 font-bold">Issue Date</label>
              <p className="text-xl">{date}</p>
            </div>
            
            <div className="mb-8">
              <label className="block text-[10px] uppercase tracking-[0.3em] text-neutral-400 font-sans mb-2 font-bold">Segment</label>
              <p className="text-xl uppercase tracking-widest">{product.segment}</p>
            </div>

            <div className="mb-12">
              <label className="block text-[10px] uppercase tracking-[0.3em] text-neutral-400 font-sans mb-2 font-bold">Item Authorized</label>
              <h2 className="text-4xl font-bold uppercase tracking-tight mb-4 leading-none">{product.name}</h2>
              <p className="text-neutral-600 leading-relaxed text-sm italic">{product.description}</p>
            </div>

            <div className="pt-8 border-t border-neutral-200">
              <label className="block text-[10px] uppercase tracking-[0.3em] text-neutral-400 font-sans mb-2 font-bold">Total Consideration</label>
              <p className="text-5xl font-black">{formatCurrency(product.price)}</p>
            </div>
          </div>

          <div className="flex flex-col gap-4">
            {product.images?.[0] && (
              <div className="aspect-[4/5] bg-neutral-100 p-8 border border-neutral-200 grayscale contrast-125">
                <img 
                  src={product.images[0].url} 
                  alt={product.name} 
                  className="w-full h-full object-contain mix-blend-multiply" 
                />
              </div>
            )}
            <p className="text-[8px] text-center uppercase tracking-[0.5em] text-neutral-400 font-sans">Certified Product Representation</p>
          </div>
        </div>

        {/* Footer / Auth */}
        <div className="mt-40 pt-20 border-t-2 border-black flex justify-between items-end">
          <div className="flex flex-col gap-4">
             <div className="w-48 h-px bg-black opacity-20"></div>
             <p className="text-[10px] uppercase tracking-[0.2em] font-sans font-bold">Authorized Signature</p>
          </div>
          <h1 className="text-6xl font-black uppercase tracking-[0.2em] mb-4">KAWANAWA</h1>
          <div className="text-right">
            <p className="text-[10px] uppercase tracking-[0.2em] font-sans text-neutral-400 mb-2">Authenticated via KAWANAWA Protocol</p>
            <div className="flex justify-end gap-1 opacity-20">
              {[...Array(20)].map((_, i) => (
                <div key={i} className="w-1 h-4 bg-black"></div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Print Button (Hidden on Print) */}
      <PrintButton />
    </div>
  )
}
