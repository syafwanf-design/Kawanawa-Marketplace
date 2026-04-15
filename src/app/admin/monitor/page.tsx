import { toggleSoldStatus, deleteProduct, getProducts } from "@/app/actions/products"
import { formatCurrency } from "@/lib/utils"
import Link from "next/link"
import { Eye, MessageSquare, Trash2, FileText, CheckCircle2, XCircle, ArrowLeft, Pencil } from "lucide-react"
import { Product } from "@/types"

export default async function AdminMonitorPage() {
  const products = await getProducts()

  return (
    <div className="flex-1 bg-background min-h-screen text-foreground p-4 md:p-8">
      <div className="max-w-7xl mx-auto pt-20">
        
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-12 gap-6">
          <div className="flex flex-col gap-2">
            <Link 
              href="/admin"
              className="inline-flex items-center gap-2 text-muted-foreground hover:text-primary transition-colors uppercase tracking-[0.2em] text-[10px] font-bold mb-2"
            >
              <ArrowLeft className="w-3 h-3" />
              Back to Dashboard
            </Link>
            <h1 className="text-4xl font-black uppercase tracking-tighter font-serif">Simplified Monitor</h1>
            <p className="text-[10px] uppercase tracking-[0.3em] text-muted-foreground font-bold">Real-time Inventory & Engagement Metrics</p>
          </div>
          
          <div className="flex gap-4">
             <Link 
               href="/admin/offers"
               className="bg-card border border-border text-foreground px-6 py-3 rounded-md font-black uppercase tracking-widest text-[10px] hover:border-primary transition-all shadow-sm"
             >
               View All Offers
             </Link>
          </div>
        </div>

        <div className="bg-card/50 border border-border rounded-xl overflow-hidden backdrop-blur-sm shadow-xl shadow-primary/5">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="border-b border-border bg-muted/50">
                <th className="px-6 py-4 text-[10px] uppercase tracking-[0.2em] font-black text-muted-foreground">Product details</th>
                <th className="px-6 py-4 text-left text-[10px] font-black uppercase tracking-widest text-muted-foreground">Asking Price</th>
                <th className="px-6 py-4 text-left text-[10px] font-black uppercase tracking-widest text-muted-foreground">Min Offer</th>
                <th className="px-6 py-4 text-left text-[10px] font-black uppercase tracking-widest text-muted-foreground">Engagement</th>
                <th className="px-6 py-4 text-[10px] uppercase tracking-[0.2em] font-black text-muted-foreground text-center">Status</th>
                <th className="px-6 py-4 text-[10px] uppercase tracking-[0.2em] font-black text-muted-foreground text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-border/50">
              {products.map((p) => {
                const product = p as Product & { _count: { offers: number } };
                return (
                  <tr key={product.id} className="hover:bg-primary/5 transition-colors group">
                    <td className="px-6 py-4">
                      <div className="flex items-center gap-4">
                        <div className="w-10 h-12 bg-muted rounded overflow-hidden flex-shrink-0 border border-border shadow-inner">
                          {product.images?.[0] && <img src={product.images[0].url} alt={product.name} className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all" />}
                        </div>
                        <div>
                          <div className="text-sm font-bold uppercase tracking-wider text-foreground group-hover:text-primary transition-colors">{product.name}</div>
                          <div className="text-[9px] text-muted-foreground font-mono mt-1 uppercase tracking-widest">ID: {product.id.substring(0, 8)}</div>
                        </div>
                      </div>
                    </td>
                    <td className="px-6 py-4">
                      <div className="text-sm font-mono text-primary font-bold">
                        {formatCurrency(product.price)}
                      </div>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <div className="text-sm font-mono text-muted-foreground">
                        {product.minPrice > 0 ? formatCurrency(product.minPrice) : "None"}
                      </div>
                    </td>
                    <td className="px-6 py-4">
                      <div className="flex items-center gap-6">
                        <div className="flex flex-col items-center gap-1" title="Views">
                          <Eye className="w-3 h-3 text-muted-foreground" />
                          <span className="text-[10px] font-bold text-foreground tracking-widest">{product.views || 0}</span>
                        </div>
                        <div className="flex flex-col items-center gap-1" title="Offers/Interested">
                          <MessageSquare className="w-3 h-3 text-muted-foreground" />
                          <span className="text-[10px] font-bold text-foreground tracking-widest">{product._count?.offers || 0}</span>
                        </div>
                      </div>
                    </td>
                    <td className="px-6 py-4 text-center">
                      <form action={toggleSoldStatus.bind(null, product.id)}>
                        <button type="submit" className="focus:outline-none">
                          {product.isSold ? (
                            <div className="flex flex-col items-center gap-1 group/status">
                              <XCircle className="w-4 h-4 text-destructive group-hover/status:scale-110 transition-transform" />
                              <span className="text-[8px] font-black uppercase text-destructive tracking-widest">Sold</span>
                            </div>
                          ) : (
                            <div className="flex flex-col items-center gap-1 group/status">
                              <CheckCircle2 className="w-4 h-4 text-emerald-600 group-hover/status:scale-110 transition-transform" />
                              <span className="text-[8px] font-black uppercase text-emerald-600 tracking-widest">Available</span>
                            </div>
                          )}
                        </button>
                      </form>
                    </td>
                    <td className="px-6 py-4">
                      <div className="flex justify-end gap-3">
                        <Link 
                          href={`/admin/edit/${product.id}`}
                          className="p-2 hover:bg-primary hover:text-primary-foreground rounded-md transition-all text-muted-foreground"
                          title="Edit Product"
                        >
                          <Pencil className="w-4 h-4" />
                        </Link>
                        <Link 
                          href={`/admin/invoice/${product.id}`}
                          target="_blank"
                          className="p-2 hover:bg-primary hover:text-primary-foreground rounded-md transition-all text-muted-foreground"
                          title="View Invoice"
                        >
                          <FileText className="w-4 h-4" />
                        </Link>
                        <form action={deleteProduct.bind(null, product.id)}>
                          <button 
                            type="submit" 
                            className="p-2 hover:bg-destructive hover:text-destructive-foreground rounded-md transition-all text-muted-foreground"
                            title="Delete Product"
                          >
                            <Trash2 className="w-4 h-4" />
                          </button>
                        </form>
                      </div>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
          {products.length === 0 && (
            <div className="text-center py-20 text-muted-foreground uppercase tracking-widest text-xs italic">Repository Empty</div>
          )}
        </div>
      </div>
    </div>
  );
}
