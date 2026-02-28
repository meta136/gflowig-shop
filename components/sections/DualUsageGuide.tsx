/* ── Step Icons ──────────────────────────────────────────── */
function StepIcon({ children }: { children: React.ReactNode }) {
  return (
    <span className="flex items-center justify-center w-10 h-10 flex-shrink-0">
      {children}
    </span>
  )
}

function IconHair() {
  return (
    <svg viewBox="0 0 40 40" className="w-10 h-10" fill="none" xmlns="http://www.w3.org/2000/svg">
      <circle cx="20" cy="20" r="19" stroke="#7A9E7A" strokeWidth="1.5" />
      <path d="M20 10 C 14 10 10 14 10 19 C 10 22 12 25 15 27" stroke="#7A9E7A" strokeWidth="1.8" strokeLinecap="round" />
      <circle cx="20" cy="24" r="4" stroke="#7A9E7A" strokeWidth="1.8" />
    </svg>
  )
}

function IconPonytail() {
  return (
    <svg viewBox="0 0 40 40" className="w-10 h-10" fill="none" xmlns="http://www.w3.org/2000/svg">
      <circle cx="20" cy="20" r="19" stroke="#7A9E7A" strokeWidth="1.5" />
      <path d="M16 18 L16 28 C16 30 18 32 20 32 C22 32 24 30 24 28 L24 18" stroke="#BEA05C" strokeWidth="2" strokeLinecap="round" />
      <ellipse cx="20" cy="18" rx="5" ry="2.5" stroke="#7A9E7A" strokeWidth="1.8" />
    </svg>
  )
}

function IconCheck() {
  return (
    <svg viewBox="0 0 40 40" className="w-10 h-10" fill="none" xmlns="http://www.w3.org/2000/svg">
      <circle cx="20" cy="20" r="19" stroke="#7A9E7A" strokeWidth="1.5" />
      <polyline points="12,21 18,27 29,14" stroke="#7A9E7A" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  )
}

function IconLamp() {
  return (
    <svg viewBox="0 0 40 40" className="w-10 h-10" fill="none" xmlns="http://www.w3.org/2000/svg">
      <circle cx="20" cy="20" r="19" stroke="#3D5A6E" strokeWidth="1.5" />
      <rect x="12" y="16" width="16" height="8" rx="2" stroke="#3D5A6E" strokeWidth="1.8" />
      <circle cx="20" cy="20" r="2.5" fill="#FFF3B0" stroke="#BEA05C" strokeWidth="1" />
    </svg>
  )
}

function IconInsert() {
  return (
    <svg viewBox="0 0 40 40" className="w-10 h-10" fill="none" xmlns="http://www.w3.org/2000/svg">
      <circle cx="20" cy="20" r="19" stroke="#3D5A6E" strokeWidth="1.5" />
      <path d="M20 28 L20 14" stroke="#3D5A6E" strokeWidth="1.8" strokeLinecap="round" />
      <polyline points="14,20 20,14 26,20" stroke="#3D5A6E" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
      <rect x="14" y="26" width="12" height="3" rx="1.5" fill="#3D5A6E" opacity="0.3" />
    </svg>
  )
}

function IconBeam() {
  return (
    <svg viewBox="0 0 40 40" className="w-10 h-10" fill="none" xmlns="http://www.w3.org/2000/svg">
      <circle cx="20" cy="20" r="19" stroke="#3D5A6E" strokeWidth="1.5" />
      <circle cx="20" cy="18" r="3" fill="#FFF3B0" stroke="#BEA05C" strokeWidth="1.2" />
      <path d="M16 23 L12 31" stroke="#FFF3B0" strokeWidth="1.5" strokeLinecap="round" opacity="0.7" />
      <path d="M20 23 L20 32" stroke="#FFF3B0" strokeWidth="2" strokeLinecap="round" opacity="0.9" />
      <path d="M24 23 L28 31" stroke="#FFF3B0" strokeWidth="1.5" strokeLinecap="round" opacity="0.7" />
    </svg>
  )
}

/* ── Data ────────────────────────────────────────────────── */
const hairSteps = [
  {
    icon:   <IconHair />,
    title:  'Stirnband anlegen',
    desc:   'Setze das gflowig-Stirnband bequem auf – positioniere es über der Stirn, sodass das integrierte Haargummi-Auge am Hinterkopf sitzt.',
  },
  {
    icon:   <IconPonytail />,
    title:  'Haar durch das Gummi',
    desc:   'Fasse dein Haar zu einem lockeren Pferdeschwanz und führe ihn durch das elastische Ring-Gummi am Hinterkopf des Bandes.',
  },
  {
    icon:   <StepIcon><span className="font-cormorant text-2xl text-sage-500 font-medium">×2</span></StepIcon>,
    title:  'Einmal eindrehen',
    desc:   'Drehe das Gummi einmal um sich selbst, sodass es leicht gespannt ist und einen sicheren Tunnel um deinen Pferdeschwanz bildet.',
  },
  {
    icon:   <IconCheck />,
    title:  'Fertig – perfekter Halt',
    desc:   'Dein Haar sitzt bombenfest. Keine Druckstellen, kein Verrutschen – auch nicht beim intensivsten Training oder der längsten Wanderung.',
  },
]

const lampSteps = [
  {
    icon:   <IconLamp />,
    title:  'Stirnlampe vorbereiten',
    desc:   'Halte deine Stirnlampe mit dem Lampengehäuse nach vorne. Das gflowig-System ist für Standard-Stirnlampen-Breiten (bis 38 mm) ausgelegt.',
  },
  {
    icon:   <IconInsert />,
    title:  'In den Slot einfädeln',
    desc:   'Schiebe das Stirnlampengehäuse von oben in den integrierten Slot des Bandes. Der Slot klemmt die Lampe kraftschlüssig ein.',
  },
  {
    icon:   <StepIcon><span className="font-cormorant text-2xl text-slate-blue-500 font-medium">90°</span></StepIcon>,
    title:  'Winkel ausrichten',
    desc:   'Richte den Lichtkegel exakt auf deinen optimalen Sichtbereich aus – 10–15 Meter vor dir, perfekt für Trail Running und Klettersteig.',
  },
  {
    icon:   <IconBeam />,
    title:  'Licht an – los geht\'s',
    desc:   'Kein Wackeln. Kein Nachstellen. Der Slot hält die Lampe in Position, auch beim Bergauf-Sprint oder hartem Trailgelände.',
  },
]

/* ── Step Card ───────────────────────────────────────────── */
function StepCard({
  step,
  index,
  accent,
}: {
  step: { icon: React.ReactNode; title: string; desc: string }
  index: number
  accent: 'sage' | 'slate'
}) {
  const num      = String(index + 1).padStart(2, '0')
  const numColor = accent === 'sage' ? 'text-sage-300' : 'text-slate-blue-200'
  const lineColor = accent === 'sage' ? 'bg-sage-200' : 'bg-slate-blue-200'

  return (
    <li className="flex gap-5">
      {/* Step number + line */}
      <div className="flex flex-col items-center gap-1 pt-1 flex-shrink-0">
        <span className={`font-cormorant text-xs font-light ${numColor}`}>{num}</span>
        {index < 3 && <div className={`w-px flex-1 min-h-[2rem] ${lineColor} mt-1`} />}
      </div>

      {/* Content */}
      <div className="pb-8">
        <div className="flex items-start gap-3 mb-2">
          {step.icon}
          <h4 className="font-cormorant text-xl font-medium text-charcoal mt-1.5">
            {step.title}
          </h4>
        </div>
        <p className="body-refined text-sm ml-[52px]">{step.desc}</p>
      </div>
    </li>
  )
}

/* ── Main Component ──────────────────────────────────────── */
export default function DualUsageGuide() {
  return (
    <section id="anleitung" className="section-pad bg-light-stone">
      <div className="container-wide">
        {/* Header */}
        <div className="text-center mb-16">
          <p className="overline mb-4">Schritt für Schritt</p>
          <h2 className="section-headline text-charcoal mb-5">
            Dein gflowig-Guide
          </h2>
          <p className="body-refined max-w-xl mx-auto">
            Zwei Anleitungen, ein Band – so holst du das Maximum aus deinem gflowig heraus.
          </p>
        </div>

        {/* Two-Column Guide */}
        <div className="grid md:grid-cols-2 gap-6 lg:gap-10">
          {/* ── Part 1: Hair-Flow Guide ── */}
          <div className="bg-white rounded-3xl overflow-hidden shadow-sm border border-sage-100">
            {/* Guide Header */}
            <div className="bg-gradient-to-br from-sage-500 to-sage-600 p-8">
              <span className="overline text-white/60 mb-3 block">Part 1</span>
              <h3 className="font-cormorant text-3xl sm:text-4xl font-medium text-white mb-2">
                The Hair-Flow Guide
              </h3>
              <p className="font-inter text-sm text-white/75">
                100% Halt. Pferdeschwanz in Sekunden.
              </p>
            </div>

            {/* Steps */}
            <div className="p-8">
              <ul className="space-y-0">
                {hairSteps.map((step, i) => (
                  <StepCard key={i} step={step} index={i} accent="sage" />
                ))}
              </ul>

              {/* Tip */}
              <div className="mt-2 bg-sage-50 border border-sage-200 rounded-2xl p-5">
                <p className="font-inter text-xs font-medium text-sage-700 mb-1 uppercase tracking-wide">
                  Pro-Tipp
                </p>
                <p className="font-inter text-sm text-charcoal/70 leading-relaxed">
                  Für extra Volumen: Ziehe den Pferdeschwanz nicht vollständig
                  durch – lasse einen Bogen stehen für den perfekten Messy-Bun-Look.
                </p>
              </div>
            </div>
          </div>

          {/* ── Part 2: Night-Vision Guide ── */}
          <div className="bg-white rounded-3xl overflow-hidden shadow-sm border border-slate-blue-100">
            {/* Guide Header */}
            <div className="bg-gradient-to-br from-slate-blue-500 to-slate-blue-700 p-8">
              <span className="overline text-white/60 mb-3 block">Part 2</span>
              <h3 className="font-cormorant text-3xl sm:text-4xl font-medium text-white mb-2">
                The Night-Vision Guide
              </h3>
              <p className="font-inter text-sm text-white/75">
                Perfekter Lichtkegel. Null Wackeln. Volle Kontrolle.
              </p>
            </div>

            {/* Steps */}
            <div className="p-8">
              <ul className="space-y-0">
                {lampSteps.map((step, i) => (
                  <StepCard key={i} step={step} index={i} accent="slate" />
                ))}
              </ul>

              {/* Tip */}
              <div className="mt-2 bg-slate-blue-50 border border-slate-blue-100 rounded-2xl p-5">
                <p className="font-inter text-xs font-medium text-slate-blue-700 mb-1 uppercase tracking-wide">
                  Pro-Tipp
                </p>
                <p className="font-inter text-sm text-charcoal/70 leading-relaxed">
                  Beim Bergsteigen: Kombiniere eine warme Frontlampe (rot) mit
                  einer hellen Hauptlampe – beide passen gleichzeitig in den Slot.
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom CTA */}
        <div className="text-center mt-14">
          <p className="body-refined mb-6">
            Fragen? Wir helfen dir gerne weiter.
          </p>
          <a href="#" className="btn-ghost">
            Kontakt aufnehmen
          </a>
        </div>
      </div>
    </section>
  )
}
