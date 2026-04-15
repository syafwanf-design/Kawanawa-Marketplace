import { getProducts } from "@/app/actions/products"
import { SparklesCore } from "@/components/ui/sparkles"
import { Product } from "@/types"
import { ProductSlider } from "@/components/ui/cards-slider"

export default async function Motorcycles() {
  const products = await getProducts('motorcycles') as Product[];

  return (
    <div className="flex-1 w-full bg-background flex flex-col">
      {/* Hero Section */}
      <div className="relative w-full min-h-[40vh] flex flex-col items-center justify-center overflow-hidden">
        <div className="w-full absolute inset-0 h-full pointer-events-none">
          <SparklesCore
            id="tsparticles-motorcycles"
            background="transparent"
            minSize={0.4}
            maxSize={1.2}
            particleDensity={80}
            className="w-full h-full opacity-40"
            particleColor="#9b2c2c"
            speed={3}
          />
        </div>
        <div className="flex flex-col items-center justify-center gap-2 relative z-20 px-4 mt-20">
          <p className="text-[10px] uppercase tracking-[0.6em] text-primary font-black mb-4">The Performance Vault</p>
          <h1 className="md:text-8xl text-5xl font-serif font-black tracking-tighter text-center bg-clip-text text-transparent bg-gradient-to-b from-primary to-primary-foreground uppercase italic pb-4">
            Motorcycles
          </h1>
        </div>
      </div>

      {/* Products Slider Section */}
      <div className="max-w-[1600px] mx-auto w-full px-4 py-20 relative z-20 font-sans">
        <div className="flex flex-col gap-6 mb-12 px-4 max-w-4xl">
          <div className="h-1 w-12 bg-primary/40"></div>
          <h2 className="text-3xl font-serif font-black uppercase tracking-tight">Active Inventory</h2>
          <p className="text-muted-foreground text-sm leading-relaxed italic border-l-2 border-primary/20 pl-6">
            A curated selection of precision-engineered machines, sourced for their mechanical purity and historical significance.
          </p>
        </div>

        {products.length === 0 ? (
          <div className="text-center text-muted-foreground uppercase tracking-[0.3em] py-40 font-light text-xs">
            Inventory Empty
          </div>
        ) : (
          <ProductSlider products={products} />
        )}
      </div>
    </div>
  )
}
