import { getAllOffers, acceptOffer, deleteOffer } from "@/app/actions/products"
import { formatCurrency } from "@/lib/utils"
import Link from "next/link"
import { ArrowLeft, User, Phone, Calendar, Package, Check, Trash2 } from "lucide-react"
import { Product, Offer } from "@/types"

export default async function AdminOffersPage() {
  const offers = await getAllOffers()

  return (
    <div className="flex-1 bg-background min-h-screen text-foreground p-4 md:p-8 font-sans">
      <div className="max-w-7xl mx-auto pt-20">
        
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-12 gap-6">
          <div className="flex flex-col gap-2">
            <Link 
              href="/admin/monitor"
              className="inline-flex items-center gap-2 text-muted-foreground hover:text-primary transition-colors uppercase tracking-[0.2em] text-[10px] font-black mb-2"
            >
              <ArrowLeft className="w-3 h-3" />
              Back to Monitor
            </Link>
            <h1 className="text-4xl md:text-5xl font-black uppercase tracking-tighter font-serif">Customer Negotiations</h1>
            <p className="text-[10px] uppercase tracking-[0.3em] text-muted-foreground font-bold">Manage Incoming Offers & Acquisition Requests</p>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {offers.length === 0 ? (
            <div className="col-span-full text-center py-20 text-muted-foreground uppercase tracking-widest text-sm font-light italic border border-dashed border-border rounded-3xl">
              Repository Empty
            </div>
          ) : (
            offers.map((offer: Offer & { product: Pick<Product, 'id' | 'name' | 'segment' | 'price'> }) => (
              <div key={offer.id} className="bg-card border border-border p-8 rounded-2xl hover:border-primary/40 transition-all flex flex-col gap-8 group shadow-xl shadow-primary/5">
                
                <div className="flex justify-between items-start">
                  <div className="p-4 bg-primary/5 rounded-full border border-primary/10 shadow-inner">
                    <User className="w-6 h-6 text-primary" />
                  </div>
                  <div className="text-right">
                    <p className="text-[10px] uppercase tracking-widest text-muted-foreground font-black mb-1">Date Submitted</p>
                    <p className="text-[10px] text-primary/70 font-bold flex items-center gap-2 justify-end">
                      <Calendar className="w-3 h-3" />
                      {new Date(offer.createdAt).toLocaleDateString()}
                    </p>
                  </div>
                </div>

                <div>
                  <h3 className="text-2xl font-serif font-black uppercase tracking-tight text-foreground mb-2">{offer.name}</h3>
                  <div className="flex items-center gap-2 text-muted-foreground text-xs font-mono">
                    <Phone className="w-3.5 h-3.5 text-primary/50" />
                    <span className="tracking-widest">{offer.phone}</span>
                  </div>
                </div>

                <div className="bg-muted/30 p-5 rounded-xl border border-border/50">
                  <div className="flex items-center gap-2 text-[10px] uppercase tracking-[0.3em] text-primary font-black mb-4">
                    <Package className="w-3.5 h-3.5 opacity-50" /> Target Acquisition
                  </div>
                  <p className="font-bold text-foreground uppercase tracking-widest text-xs mb-1">{offer.product.name}</p>
                  <p className="text-[10px] text-muted-foreground uppercase tracking-widest font-mono">Base: {formatCurrency(offer.product.price)}</p>
                </div>

                <div className="flex flex-col gap-1">
                  <p className="text-[10px] uppercase tracking-[0.3em] text-primary font-black">Proposed Offer</p>
                  <p className="text-3xl font-mono font-black text-foreground flex items-center gap-1 -ml-1">
                    <span className="text-primary text-xl">Rp</span>
                    {formatCurrency(offer.price).replace('Rp', '').trim()}
                  </p>
                </div>

                <div className="mt-auto pt-8 border-t border-border grid grid-cols-2 gap-3">
                  <form action={acceptOffer.bind(null, offer.id, offer.product.id)} className="col-span-2">
                    <button 
                      type="submit"
                      className="w-full bg-emerald-600 text-white text-[9px] font-black uppercase tracking-widest px-6 py-4 rounded-xl hover:bg-emerald-700 transition-all shadow-lg shadow-emerald-600/20 flex items-center justify-center gap-2"
                    >
                      <Check className="w-3.5 h-3.5" />
                      Accept Acquisition
                    </button>
                  </form>
                  
                  <a
                    href={`tel:${offer.phone}`}
                    className="col-span-1 border border-border bg-background text-foreground text-[9px] font-black uppercase tracking-widest px-4 py-3 rounded-xl hover:border-primary hover:text-primary transition-all text-center flex items-center justify-center"
                  >
                    Contact
                  </a>

                  <form action={deleteOffer.bind(null, offer.id)} className="col-span-1">
                    <button 
                      type="submit"
                      className="w-full border border-border bg-background text-muted-foreground text-[9px] font-black uppercase tracking-widest px-4 py-3 rounded-xl hover:border-destructive hover:text-destructive transition-all flex items-center justify-center gap-2"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                      Discard
                    </button>
                  </form>
                </div>

              </div>
            ))
          )}
        </div>
      </div>
    </div>
  )
}
