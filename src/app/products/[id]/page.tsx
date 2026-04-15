import { getProductById } from "@/app/actions/products"
import { notFound } from "next/navigation"
import { NegotiationForm } from "@/components/NegotiationForm"
import { ThumbnailCarousel } from "@/components/ui/thumbnail-carousel"
import { ViewTracker } from "@/components/ViewTracker"
import { ChevronLeft } from "lucide-react"
import { formatCurrency } from "@/lib/utils"
import Link from "next/link"
import { Product } from "@/types"

export default async function ProductDetailPage({ params }: { params: { id: string } }) {
  const product = await getProductById(params.id) as Product | null

  if (!product) {
    notFound()
  }

  // Map product images to ThumbnailCarousel items
  const carouselItems = (product.images || []).map((img) => ({
    id: img.id,
    url: img.url,
    title: product.name
  }))

  return (
    <div className="flex-1 bg-background text-foreground px-4 md:px-8 py-20 font-sans">
      <ViewTracker productId={product.id} />
      <div className="max-w-7xl mx-auto">
        {/* Breadcrumb / Back */}
        <div className="flex justify-between items-center mb-16">
          <Link 
            href={`/${product.segment}`}
            className="inline-flex items-center gap-2 text-muted-foreground hover:text-primary transition-colors uppercase tracking-[0.2em] text-[10px] font-black"
          >
            <ChevronLeft className="w-4 h-4" />
            Back to {product.segment}
          </Link>
          
          <div className="flex items-center gap-3">
            <span className="text-[10px] uppercase tracking-[0.5em] text-primary font-black border border-primary/20 bg-primary/5 px-4 py-2 rounded-sm shadow-sm">
              {product.segment}
            </span>
            {product.isSold && (
              <span className="text-[10px] uppercase tracking-[0.5em] text-destructive font-black border border-destructive/20 bg-destructive/5 px-4 py-2 rounded-sm shadow-sm">
                Acquired
              </span>
            )}
          </div>
        </div>

        {/* Hero Section with ThumbnailCarousel */}
        <div className="flex flex-col gap-20">
          <div className="w-full max-w-5xl mx-auto">
            <ThumbnailCarousel items={carouselItems} className="mb-12" />
          </div>

          {/* Details & Info */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-20 items-start">
            <div className="flex flex-col gap-8">
              <div className="flex flex-col gap-4">
                <h1 className="text-4xl md:text-6xl font-black uppercase tracking-tighter leading-[0.9] font-serif text-foreground break-words">
                  {product.name}
                </h1>
                <p className="text-2xl md:text-3xl font-mono text-primary font-bold">{formatCurrency(product.price)}</p>
              </div>
              
              <div className="max-w-xl">
                <p className="text-muted-foreground leading-relaxed text-sm font-light italic border-l-2 border-primary/20 pl-6">
                  {product.description}
                </p>
              </div>
            </div>

            <div className="flex flex-col gap-8">
              {/* Negotiation Section */}
              {!product.isSold && (
                <div className="bg-card/50 backdrop-blur-sm p-4 rounded-3xl border border-border/50">
                  <NegotiationForm productId={product.id} basePrice={product.price} minPrice={product.minPrice} />
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
