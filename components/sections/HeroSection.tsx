import Image from 'next/image'
import Link from 'next/link'

function ArrowDown() {
  return (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
      <line x1="12" y1="5" x2="12" y2="19" />
      <polyline points="19 12 12 19 5 12" />
    </svg>
  )
}

function ArrowRight() {
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <line x1="5" y1="12" x2="19" y2="12" />
      <polyline points="12 5 19 12 12 19" />
    </svg>
  )
}

export default function HeroSection() {
  return (
    <section className="relative w-full h-screen min-h-[680px] max-h-[1000px] overflow-hidden hero-grain">
      {/* Background Image */}
      <div className="absolute inset-0">
        <Image
          src="https://picsum.photos/seed/alpine-runner/1920/1080"
          alt="Atlhletin auf einem Berggipfel bei Sonnenaufgang"
          fill
          priority
          className="object-cover object-center scale-105"
          sizes="100vw"
        />
        {/* Multi-layer gradient overlay for depth */}
        <div className="absolute inset-0 bg-gradient-to-br from-slate-blue-900/75 via-slate-blue-700/40 to-transparent" />
        <div className="absolute inset-0 bg-gradient-to-t from-charcoal/60 via-transparent to-transparent" />
      </div>

      {/* Decorative vertical label */}
      <div className="absolute left-8 top-1/2 -translate-y-1/2 hidden lg:flex items-center gap-3">
        <span className="writing-vertical text-white/40 font-inter text-xs tracking-widest2 uppercase">
          Kollektion 2025
        </span>
        <div className="w-px h-16 bg-white/20" />
      </div>

      {/* Main Content */}
      <div className="relative h-full container-wide flex flex-col justify-center">
        <div className="max-w-2xl">
          {/* Overline */}
          <div className="flex items-center gap-3 mb-6 animate-fade-in-up opacity-0 stagger-1">
            <div className="w-8 h-px bg-white/60" />
            <span className="font-inter text-xs tracking-widest2 uppercase text-white/70">
              Freiheit in Bewegung
            </span>
          </div>

          {/* Headline */}
          <h1 className="display-headline text-white mb-6 text-balance animate-fade-in-up opacity-0 stagger-2">
            Halt.
            <br />
            <em className="italic font-light text-sand-300">Stil.</em>
            <br />
            Abenteuer.
          </h1>

          {/* Subline */}
          <p className="font-inter text-base sm:text-lg text-white/75 leading-relaxed mb-10 max-w-lg animate-fade-in-up opacity-0 stagger-3">
            Stirnbänder, die mitdenken – mit integriertem Haargummi für
            perfekten Halt und einem Stirnlampen-Slot für jedes Abenteuer.
          </p>

          {/* CTAs */}
          <div className="flex flex-wrap gap-4 animate-fade-in-up opacity-0 stagger-4">
            <a href="#kollektion" className="btn-primary">
              Kollektion entdecken
              <ArrowRight />
            </a>
            <a href="#innovation" className="btn-outline">
              Wie es funktioniert
            </a>
          </div>
        </div>
      </div>

      {/* Feature Pills – bottom */}
      <div className="absolute bottom-0 left-0 right-0">
        <div className="container-wide pb-8">
          <div className="flex flex-wrap gap-3">
            {['Rutschfest', 'Für alle Haartypen', 'Stirnlampen-Ready', 'Handgefertigt'].map((tag) => (
              <span
                key={tag}
                className="font-inter text-xs text-white/70 bg-white/10 backdrop-blur-sm border border-white/15 px-4 py-1.5 rounded-full"
              >
                {tag}
              </span>
            ))}
          </div>
        </div>
      </div>

      {/* Scroll Indicator */}
      <Link
        href="#innovation"
        aria-label="Nach unten scrollen"
        className="absolute bottom-8 right-8 text-white/50 hover:text-white transition-colors duration-300 animate-gentle-float hidden sm:block"
      >
        <ArrowDown />
      </Link>
    </section>
  )
}
