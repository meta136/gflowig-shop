'use client'

import { useState } from 'react'

type Mode = 'hair' | 'headlamp'

const MODES = {
  hair: {
    tag:         'Hair-Flow System',
    headline:    'Pferdeschwanz-Freiheit',
    subline:     'Integriertes Haargummi für ultimativen Halt',
    description: 'Das patentierte Hair-Flow-System hält dein Haar präzise in Position. Kein Verrutschen beim Sprint, kein Aufgeben in der Yoga-Umkehrung – nur reiner Halt, von morgens bis abends.',
    features: [
      { icon: '✦', text: '100% Halt ohne Verrutschen' },
      { icon: '✦', text: 'Pferdeschwanz in unter 3 Sekunden' },
      { icon: '✦', text: 'Für alle Haartypen geeignet' },
      { icon: '✦', text: 'Druckpunktfrei für stundenlangen Komfort' },
    ],
    badge:       'Ideal für Yoga · Joggen · Alltag',
    color:       'sage',
    bgClass:     'bg-sage-50',
    accentClass: 'bg-sage-500',
    textClass:   'text-sage-600',
    borderClass: 'border-sage-200',
  },
  headlamp: {
    tag:         'Night-Vision System',
    headline:    'Stirnlampen-Präzision',
    subline:     'Maßgefertigter Slot für optimalen Lichtkegel',
    description: 'Der integrierte Stirnlampen-Slot fixiert deine Lampe mit chirurgischer Präzision – kein Wackeln, kein Verrutschen, kein Lichtverlust. Für den Trail bei Nacht und den Berggipfel im Morgengrauen.',
    features: [
      { icon: '✦', text: 'Universeller Stirnlampen-Slot' },
      { icon: '✦', text: 'Null Wackeln bei jedem Tempo' },
      { icon: '✦', text: 'Optimaler 90°-Lichtkegel' },
      { icon: '✦', text: 'Für Trail Running & Bergsteigen' },
    ],
    badge:       'Ideal für Trailrunning · Klettern · Klettersteig',
    color:       'slate-blue',
    bgClass:     'bg-slate-blue-50',
    accentClass: 'bg-slate-blue-500',
    textClass:   'text-slate-blue-500',
    borderClass: 'border-slate-blue-200',
  },
} as const

/* ── SVG Illustrations ───────────────────────────────────── */
function HairIllustration({ active }: { active: boolean }) {
  return (
    <div className={`transition-all duration-700 ${active ? 'opacity-100 scale-100' : 'opacity-0 scale-95'}`}>
      <svg viewBox="0 0 240 240" className="w-full h-full" fill="none" xmlns="http://www.w3.org/2000/svg">
        {/* Stirnband */}
        <ellipse cx="120" cy="95" rx="72" ry="28" stroke="#7A9E7A" strokeWidth="14" strokeLinecap="round" fill="none" />
        {/* Haargummi-Ring */}
        <circle cx="120" cy="123" r="10" stroke="#7A9E7A" strokeWidth="3" fill="#7A9E7A22" />
        {/* Haar-Stränge nach unten */}
        <path d="M108 135 C 100 155 98 170 105 185" stroke="#BEA05C" strokeWidth="4" strokeLinecap="round" />
        <path d="M120 133 C 120 153 120 168 120 185" stroke="#BEA05C" strokeWidth="4" strokeLinecap="round" />
        <path d="M132 135 C 140 155 142 170 135 185" stroke="#BEA05C" strokeWidth="4" strokeLinecap="round" />
        {/* Check mark */}
        <circle cx="182" cy="60" r="18" fill="#7A9E7A" />
        <polyline points="174,60 180,66 191,52" stroke="white" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
        {/* Sparkles */}
        <g opacity={active ? 1 : 0} style={{ transition: 'opacity 1s 0.4s' }}>
          <circle cx="55" cy="75" r="3" fill="#7A9E7A44" />
          <circle cx="65" cy="55" r="2" fill="#7A9E7A66" />
          <circle cx="175" cy="110" r="2.5" fill="#7A9E7A44" />
        </g>
      </svg>
    </div>
  )
}

function HeadlampIllustration({ active }: { active: boolean }) {
  return (
    <div className={`transition-all duration-700 ${active ? 'opacity-100 scale-100' : 'opacity-0 scale-95'}`}>
      <svg viewBox="0 0 240 240" className="w-full h-full" fill="none" xmlns="http://www.w3.org/2000/svg">
        {/* Stirnband */}
        <ellipse cx="120" cy="100" rx="72" ry="28" stroke="#3D5A6E" strokeWidth="14" strokeLinecap="round" fill="none" />
        {/* Stirnlampen-Slot Rechteck */}
        <rect x="100" y="78" width="40" height="22" rx="5" fill="#3D5A6E" />
        {/* Stirnlampe Body */}
        <rect x="103" y="82" width="34" height="14" rx="3" fill="#CBD5DC" />
        {/* Lampe – Lichtquelle */}
        <circle cx="122" cy="89" r="5" fill="#FFF3B0" stroke="#BEA05C" strokeWidth="1.5" />
        {/* Lichtstrahlen */}
        <g opacity={active ? 1 : 0} style={{ transition: 'opacity 0.6s 0.5s' }}>
          <path d="M115 130 L 100 170" stroke="#FFF3B0" strokeWidth="2" strokeLinecap="round" opacity="0.5" />
          <path d="M122 130 L 122 175" stroke="#FFF3B0" strokeWidth="2.5" strokeLinecap="round" opacity="0.7" />
          <path d="M129 130 L 144 170" stroke="#FFF3B0" strokeWidth="2" strokeLinecap="round" opacity="0.5" />
          <path d="M108 135 L 88 175" stroke="#FFF3B0" strokeWidth="1.5" strokeLinecap="round" opacity="0.3" />
          <path d="M136 135 L 156 175" stroke="#FFF3B0" strokeWidth="1.5" strokeLinecap="round" opacity="0.3" />
          {/* Light cone fill */}
          <path d="M115 130 L 88 175 L 156 175 L 136 130" fill="#FFF3B033" />
        </g>
        {/* Check */}
        <circle cx="182" cy="60" r="18" fill="#3D5A6E" />
        <polyline points="174,60 180,66 191,52" stroke="white" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    </div>
  )
}

export default function DualInnovationSection() {
  const [activeMode, setActiveMode] = useState<Mode>('hair')
  const mode = MODES[activeMode]

  return (
    <section id="innovation" className="section-pad bg-warm-white overflow-hidden">
      <div className="container-wide">
        {/* Header */}
        <div className="text-center mb-14">
          <p className="overline mb-4">Das gflowig-Prinzip</p>
          <h2 className="section-headline text-charcoal mb-5">
            Ein Band. Zwei Superkräfte.
          </h2>
          <p className="body-refined max-w-xl mx-auto">
            Entworfen für den echten Alltag: wechsle in Sekunden zwischen
            Hair-Flow-Modus und Night-Vision-Modus.
          </p>
        </div>

        {/* Toggle Buttons */}
        <div className="flex justify-center mb-12">
          <div className="inline-flex p-1 bg-light-stone rounded-full gap-1 shadow-inner">
            {(Object.keys(MODES) as Mode[]).map((m) => (
              <button
                key={m}
                onClick={() => setActiveMode(m)}
                className={`
                  relative px-6 py-2.5 rounded-full font-inter text-sm font-medium
                  transition-all duration-400 ease-out
                  ${activeMode === m
                    ? m === 'hair'
                      ? 'bg-sage-500 text-white shadow-md'
                      : 'bg-slate-blue-500 text-white shadow-md'
                    : 'text-charcoal/60 hover:text-charcoal'}
                `}
              >
                {m === 'hair' ? '🌿 Hair-Flow' : '🔦 Night-Vision'}
              </button>
            ))}
          </div>
        </div>

        {/* Content Panel */}
        <div
          key={activeMode}
          className={`
            rounded-3xl overflow-hidden border ${mode.borderClass}
            animate-mode-enter
          `}
        >
          <div className={`${mode.bgClass} grid md:grid-cols-2 gap-0`}>
            {/* Illustration Side */}
            <div className="relative flex items-center justify-center p-12 md:p-16">
              {/* Decorative circle */}
              <div className={`absolute w-72 h-72 rounded-full ${mode.accentClass} opacity-[0.07] blur-3xl`} />
              <div className="relative w-48 h-48 sm:w-56 sm:h-56">
                {activeMode === 'hair'
                  ? <HairIllustration active />
                  : <HeadlampIllustration active />
                }
              </div>
            </div>

            {/* Text Side */}
            <div className="flex flex-col justify-center p-8 md:p-12 lg:p-16 bg-white/60 backdrop-blur-sm">
              <span className={`overline ${mode.textClass} mb-3`}>{mode.tag}</span>
              <h3 className="font-cormorant text-3xl sm:text-4xl font-medium text-charcoal mb-2">
                {mode.headline}
              </h3>
              <p className={`font-inter text-sm font-medium ${mode.textClass} mb-5`}>
                {mode.subline}
              </p>
              <p className="body-refined mb-8 leading-relaxed">
                {mode.description}
              </p>

              {/* Feature List */}
              <ul className="space-y-3 mb-8">
                {mode.features.map((feat) => (
                  <li key={feat.text} className="flex items-start gap-3">
                    <span className={`${mode.textClass} text-xs mt-0.5 flex-shrink-0`}>
                      {feat.icon}
                    </span>
                    <span className="font-inter text-sm text-charcoal/80">{feat.text}</span>
                  </li>
                ))}
              </ul>

              {/* Badge */}
              <div className={`inline-flex items-center gap-2 border ${mode.borderClass} rounded-full px-4 py-2 w-fit`}>
                <span className={`font-inter text-xs ${mode.textClass}`}>{mode.badge}</span>
              </div>
            </div>
          </div>
        </div>

        {/* Stats Row */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mt-12 pt-10 border-t border-charcoal/8">
          {[
            { num: '2-in-1',    label: 'Funktionen' },
            { num: '< 3s',      label: 'Pferdeschwanz-Setup' },
            { num: '100%',      label: 'Rutschfester Halt' },
            { num: 'Universal', label: 'Stirnlampen-Slot' },
          ].map((stat) => (
            <div key={stat.label} className="text-center">
              <p className="font-cormorant text-3xl sm:text-4xl font-medium text-charcoal mb-1">
                {stat.num}
              </p>
              <p className="overline">{stat.label}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
