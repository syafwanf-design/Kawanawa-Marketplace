import { createProduct } from "@/app/actions/products"
import Link from "next/link"
import { MultiFileUpload } from "@/components/MultiFileUpload"

export const dynamic = 'force-dynamic'

export default function AddProduct() {
  return (
    <div className="flex-1 bg-neutral-950 min-h-screen text-white p-8">
      <div className="max-w-2xl mx-auto pt-24">
        <div className="mb-12 border-b border-neutral-800 pb-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <h1 className="text-4xl font-black uppercase tracking-widest">Add Product</h1>
          <Link href="/admin" className="text-neutral-500 hover:text-white uppercase tracking-widest text-sm font-bold transition">
            Back to Dashboard
          </Link>
        </div>

        <form action={createProduct} className="bg-neutral-900 border border-neutral-800 rounded-xl p-8 flex flex-col gap-6">
          <div className="flex flex-col gap-2">
            <label className="text-neutral-400 text-xs font-semibold tracking-wider uppercase">Segment</label>
            <select 
              name="segment" 
              required
              className="bg-black border border-neutral-800 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-white transition-colors appearance-none"
            >
              <option value="motorcycles">Motorcycles</option>
              <option value="sports">Sports Equipment</option>
              <option value="watches">Watches</option>
            </select>
          </div>
          
          <div className="flex flex-col gap-2">
            <label className="text-neutral-400 text-xs font-semibold tracking-wider uppercase">Product Name</label>
            <input 
              name="name" 
              type="text" 
              required
              className="bg-black border border-neutral-800 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-white transition-colors"
            />
          </div>
          
          <div className="flex flex-col gap-2">
            <label className="text-neutral-400 text-xs font-semibold tracking-wider uppercase">Description</label>
            <textarea 
              name="description" 
              required
              rows={4}
              className="bg-black border border-neutral-800 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-white transition-colors resize-none"
            ></textarea>
          </div>

          <div className="flex flex-col gap-2">
            <label className="text-neutral-400 text-xs font-semibold tracking-wider uppercase">Asking Price (IDR)</label>
            <input 
              name="price" 
              type="number" 
              required
              placeholder="e.g. 50000000"
              className="bg-black border border-neutral-800 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-white transition-colors"
            />
          </div>

          <div className="flex flex-col gap-2">
            <label className="text-neutral-400 text-xs font-semibold tracking-wider uppercase">Minimum Offer Price (IDR)</label>
            <input 
              name="minPrice" 
              type="number" 
              placeholder="e.g. 45000000"
              className="bg-black border border-neutral-800 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-white transition-colors"
            />
          </div>

          <MultiFileUpload />

          <button 
            type="submit" 
            className="mt-4 bg-white text-black font-bold uppercase tracking-widest py-4 rounded-lg hover:bg-neutral-200 transition-colors w-full"
          >
            Create Product
          </button>
        </form>
      </div>
    </div>
  )
}
