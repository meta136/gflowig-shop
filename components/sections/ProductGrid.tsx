import Image from 'next/image'
import Link from 'next/link'
import { products } from '@/lib/products'

function ArrowRight() {
  return (
    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
      <line x1="5" y1="12" x2="19" y2="12" />
      <polyline points="12 5 19 12 12 19" />
    </svg>
  )
}

function StarIcon() {
  return (
    <svg width="12" height="12" viewBox="0 0 24 24" fill="currentColor" className="text-sand-400">
      <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2" />
    </svg>
  )
}

interface ProductCardProps {
  product: typeof products[0]
  priority?: boolean
}

function ProductCard({ product, priority = false }: ProductCardProps) {
  const badgeStyles: Record<string, string> = {
    'Bestseller': 'bg-sand-400 text-white',
    'Neu':        'bg-sage-500 text-white',
  }

  return (
    <article className="product-card group" tabIndex={0}>
      {/* Image Area */}
      <div className="relative aspect-[4/5] overflow-hidden bg-light-stone">
        <Image
          src={`https://picsum.photos/seed/${product.imageSeed}/800/1000`}
          alt={product.imageAlt}
          fill
          priority={priority}
          className="object-cover object-center transition-transform duration-700 group-hover:scale-105"
          sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
        />

        {/* Overlay gradient */}
        <div className="absolute inset-0 bg-gradient-to-t from-charcoal/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />

        {/* Badge */}
        {product.badge && (
          <div className="absolute top-4 left-4">
            <span className={`font-inter text-xs font-medium px-3 py-1.5 rounded-full ${badgeStyles[product.badge] ?? 'bg-charcoal text-white'}`}>
              {product.badge}
            </span>
          </div>
        )}

        {/* Quick-View hover button */}
        <div className="absolute bottom-4 left-4 right-4 opacity-0 translate-y-2 group-hover:opacity-100 group-hover:translate-y-0 transition-all duration-400">
          <button className="w-full bg-white/95 backdrop-blur-sm text-charcoal font-inter text-sm font-medium py-3 rounded-xl hover:bg-white transition-colors">
            Schnellansicht
          </button>
        </div>
      </div>

      {/* Product Info */}
      <div className="p-5">
        {/* Category */}
        <p className="overline mb-2">{product.category}</p>

        {/* Name + Price row */}
        <div className="flex items-start justify-between gap-2 mb-3">
          <h3 className="font-cormorant text-xl font-medium text-charcoal leading-tight">
            {product.name}
          </h3>
          <span className="font-inter text-base font-medium text-charcoal flex-shrink-0">
            {product.price.toFixed(2).replace('.', ',')} €
          </span>
        </div>

        {/* Star Rating Placeholder */}
        <div className="flex items-center gap-1 mb-4">
          {[...Array(5)].map((_, i) => (
            <StarIcon key={i} />
          ))}
          <span className="font-inter text-xs text-charcoal/40 ml-1">(4.9)</span>
        </div>

        {/* Color Swatches */}
        <div className="flex items-center gap-2 mb-5">
          {product.colors.map((color) => (
            <button
              key={color.name}
              title={color.name}
              className="w-5 h-5 rounded-full border-2 border-white shadow-sm ring-1 ring-charcoal/10 hover:ring-charcoal/30 transition-all"
              style={{ backgroundColor: color.hex }}
              aria-label={color.name}
            />
          ))}
          <span className="font-inter text-xs text-charcoal/40 ml-1">
            {product.colors.length} Farben
          </span>
        </div>

        {/* CTA */}
        <Link
          href={`/produkte/${product.slug}`}
          className="flex items-center justify-between w-full text-slate-blue-500 hover:text-slate-blue-700 transition-colors group/link"
        >
          <span className="font-inter text-sm font-medium">In den Warenkorb</span>
          <span className="p-2 rounded-full bg-slate-blue-50 group-hover/link:bg-slate-blue-100 transition-colors">
            <ArrowRight />
          </span>
        </Link>
      </div>
    </article>
  )
}

export default function ProductGrid() {
  return (
    <section id="kollektion" className="section-pad bg-warm-white">
      <div className="container-wide">
        {/* Header */}
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-6 mb-12">
          <div>
            <p className="overline mb-4">Die Kollektion</p>
            <h2 className="section-headline text-charcoal">
              Entdecke gflowig
            </h2>
          </div>
          <div className="flex items-center gap-3">
            <Link
              href="#"
              className="font-inter text-sm text-charcoal/60 hover:text-charcoal transition-colors flex items-center gap-2"
            >
              Alle Produkte <ArrowRight />
            </Link>
          </div>
        </div>

        {/* Filter Tabs */}
        <div className="flex gap-3 mb-10 overflow-x-auto pb-2">
          {['Alle', 'Bestseller', 'Yoga & Wellness', 'Trail & Outdoor', 'Everyday'].map((filter, i) => (
            <button
              key={filter}
              className={`
                flex-shrink-0 font-inter text-sm px-5 py-2 rounded-full border transition-all duration-300
                ${i === 0
                  ? 'bg-charcoal text-white border-charcoal'
                  : 'border-charcoal/20 text-charcoal/60 hover:border-charcoal/50 hover:text-charcoal'}
              `}
            >
              {filter}
            </button>
          ))}
        </div>

        {/* Product Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
          {products.map((product, i) => (
            <ProductCard key={product.id} product={product} priority={i === 0} />
          ))}
        </div>

        {/* Trust Signals */}
        <div className="mt-16 pt-10 border-t border-charcoal/8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 text-center">
            {[
              { icon: '✦', title: 'Handgefertigt', desc: 'Mit Liebe in Deutschland' },
              { icon: '✦', title: 'Kostenloser Versand', desc: 'Ab 30 € Bestellwert' },
              { icon: '✦', title: '30 Tage Rückgabe', desc: 'Ohne Wenn und Aber' },
              { icon: '✦', title: 'Nachhaltig', desc: 'Zertifizierte Materialien' },
            ].map((signal) => (
              <div key={signal.title} className="flex flex-col items-center gap-2">
                <span className="text-sage-400 text-sm">{signal.icon}</span>
                <h4 className="font-inter text-sm font-medium text-charcoal">{signal.title}</h4>
                <p className="font-inter text-xs text-charcoal/50">{signal.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
