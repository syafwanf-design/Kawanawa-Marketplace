import { getProducts } from "@/app/actions/products"
import { logout } from "@/app/actions/auth"
import Link from "next/link"
import { ProductSlider } from "@/components/ui/cards-slider"
import { Product } from "@/types"

export default async function AdminDashboard() {
  const products = await getProducts() as Product[]

  return (
    <div className="flex-1 bg-background min-h-screen text-foreground p-8">
      <div className="max-w-7xl mx-auto pt-24">
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-12 border-b border-border pb-8 gap-6">
          <div className="flex flex-col gap-2">
            <h1 className="text-4xl md:text-5xl font-black uppercase tracking-tighter text-foreground font-serif">Inventory</h1>
            <p className="text-[10px] uppercase tracking-[0.3em] text-muted-foreground font-bold">KAWANAWA Management Portal</p>
          </div>
          <div className="flex flex-wrap gap-4">
            <Link 
              href="/admin/monitor"
              className="bg-card border border-border text-muted-foreground px-8 py-3 rounded-md font-black uppercase tracking-widest text-[10px] hover:border-primary hover:text-primary transition-all duration-300 shadow-sm"
            >
              Monitor Insights
            </Link>
            <Link 
              href="/admin/add"
              className="bg-primary text-primary-foreground px-8 py-3 rounded-md font-black uppercase tracking-widest text-[10px] hover:bg-primary/90 transition-all duration-300 shadow-lg shadow-primary/20"
            >
              Add Product
            </Link>
            <form action={logout}>
              <button 
                type="submit"
                className="bg-background border border-border text-muted-foreground px-6 py-3 rounded-md font-black uppercase tracking-widest text-[10px] hover:border-destructive hover:text-destructive transition-all duration-300"
              >
                Logout
              </button>
            </form>
          </div>
        </div>

        {products.length === 0 ? (
          <div className="text-center py-40 text-muted-foreground uppercase tracking-[0.4em] text-sm font-light italic">
            Repository Empty
          </div>
        ) : (
          <div className="flex flex-col gap-12">
             <div className="flex flex-col gap-4 px-4">
                <div className="h-px w-12 bg-primary/40"></div>
                <h2 className="text-2xl font-serif font-black uppercase tracking-tighter">Active Deck</h2>
             </div>
             <ProductSlider 
                products={products} 
                isAdmin={true}
             />
          </div>
        )}
      </div>
    </div>
  )
}
