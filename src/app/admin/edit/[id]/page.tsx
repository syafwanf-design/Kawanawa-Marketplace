import { getProductById, updateProduct } from "@/app/actions/products"
import Link from "next/link"
import { MultiFileUpload } from "@/components/MultiFileUpload"
import { redirect } from "next/navigation"

export default async function EditProduct({ params }: { params: { id: string } }) {
  const product = await getProductById(params.id)

  if (!product) {
    redirect('/admin')
  }

  const updateProductWithId = updateProduct.bind(null, params.id)

  return (
    <div className="flex-1 bg-neutral-900 min-h-screen text-white p-8">
      <div className="max-w-2xl mx-auto pt-24">
        <div className="mb-12 border-b border-neutral-800 pb-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <h1 className="text-4xl font-black uppercase tracking-widest">Edit Product</h1>
          <Link href="/admin" className="text-neutral-500 hover:text-white uppercase tracking-widest text-sm font-bold transition">
            Back to Dashboard
          </Link>
        </div>

        <form action={updateProductWithId} className="bg-neutral-800 border border-neutral-700 rounded-xl p-8 flex flex-col gap-6 shadow-2xl">
          <div className="flex flex-col gap-2">
            <label className="text-neutral-400 text-xs font-semibold tracking-wider uppercase">Segment</label>
            <select 
              name="segment" 
              required
              defaultValue={product.segment}
              className="bg-black border border-neutral-700 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-white transition-colors appearance-none"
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
              defaultValue={product.name}
              className="bg-black border border-neutral-700 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-white transition-colors"
            />
          </div>
          
          <div className="flex flex-col gap-2">
            <label className="text-neutral-400 text-xs font-semibold tracking-wider uppercase">Description</label>
            <textarea 
              name="description" 
              required
              rows={4}
              defaultValue={product.description}
              className="bg-black border border-neutral-700 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-white transition-colors resize-none"
            ></textarea>
          </div>

          <div className="flex flex-col gap-2">
            <label className="text-neutral-400 text-xs font-semibold tracking-wider uppercase">Asking Price (IDR)</label>
            <input 
              name="price" 
              type="number" 
              required
              defaultValue={product.price}
              className="bg-black border border-neutral-700 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-white transition-colors"
            />
          </div>

          <div className="flex flex-col gap-2">
            <label className="text-neutral-400 text-xs font-semibold tracking-wider uppercase">Minimum Offer Price (IDR)</label>
            <input 
              name="minPrice" 
              type="number" 
              defaultValue={product.minPrice || 0}
              className="bg-black border border-neutral-700 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-white transition-colors"
            />
          </div>

          <div className="p-4 bg-neutral-900 border border-neutral-700 rounded-lg flex flex-col gap-3">
             <label className="text-neutral-400 text-[10px] font-black uppercase tracking-widest">Current Photos</label>
             <div className="flex gap-2 flex-wrap">
                {product.images.map((img) => (
                  <img key={img.id} src={img.url} alt="Current" className="w-16 h-16 object-cover rounded border border-neutral-700" />
                ))}
             </div>
             <p className="text-[10px] text-neutral-500 italic uppercase">Note: Uploading new photos will replace all existing ones.</p>
          </div>

          <MultiFileUpload required={false} />

          <button 
            type="submit" 
            className="mt-4 bg-white text-black font-bold uppercase tracking-widest py-4 rounded-lg hover:bg-neutral-200 transition-colors w-full"
          >
            Update Product
          </button>
        </form>
      </div>
    </div>
  )
}
