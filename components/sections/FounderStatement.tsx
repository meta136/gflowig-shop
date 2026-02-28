import Image from 'next/image'

const STATEMENT = `Mit gflowig entwerfe und fertige ich funktionale, hochwertige Stirnbänder, die dich im Alltag, beim Sport und bei jedem Abenteuer zuverlässig begleiten sollen. Jedes meiner Produkte ist mit Blick auf Komfort, Alltagstauglichkeit und stilvolle Vielseitigkeit gestaltet – sie sollen nicht nur gut aussehen, sondern auch wirklich halten, was sie versprechen: ob beim Joggen, Radeln, Tauchen, Yoga oder einfach unterwegs.

Ich glaube, dass kleine Details wie ein perfekt sitzendes Stirnband den Unterschied im Tag ausmachen können: Es hält Haare im Zaum, bleibt rutschfest bei Bewegung und bringt ein Stück Lebensfreude in deinen Look. Mit Liebe zum Detail und einem klaren Fokus auf Qualität möchte ich Produkte schaffen, die du immer wieder gerne nutzt und weiterempfiehlst.

Dein Wohlbefinden und deine Zufriedenheit stehen für mich im Mittelpunkt – denn gutes Design sollte nicht nur schön, sondern auch funktional sein.`

function QuoteIcon() {
  return (
    <svg
      className="w-16 h-16 text-sand-300 opacity-60"
      viewBox="0 0 80 60"
      fill="currentColor"
      xmlns="http://www.w3.org/2000/svg"
    >
      <path d="M0 60V36C0 18.4 10.4 7.6 31.2 0L36 9.6C24.8 13.2 18 18.8 15.6 26.4H28V60H0ZM44 60V36C44 18.4 54.4 7.6 75.2 0L80 9.6C68.8 13.2 62 18.8 59.6 26.4H72V60H44Z" />
    </svg>
  )
}

export default function FounderStatement() {
  const paragraphs = STATEMENT.split('\n\n')

  return (
    <section id="story" className="section-pad relative overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0 bg-gradient-to-br from-sand-50 via-warm-white to-sage-50" />

      {/* Decorative blobs */}
      <div className="absolute top-0 right-0 w-96 h-96 rounded-full bg-sand-100 opacity-40 blur-3xl -translate-y-1/2 translate-x-1/4 pointer-events-none" />
      <div className="absolute bottom-0 left-0 w-80 h-80 rounded-full bg-sage-100 opacity-30 blur-3xl translate-y-1/2 -translate-x-1/4 pointer-events-none" />

      <div className="relative container-wide">
        <div className="grid lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          {/* Left: Portrait Placeholder */}
          <div className="lg:col-span-4 flex justify-center lg:justify-start">
            <div className="relative">
              {/* Frame decoration */}
              <div className="absolute -inset-3 rounded-3xl border border-sand-300/50 rotate-2" />
              <div className="relative w-72 h-80 sm:w-80 sm:h-96 rounded-2xl overflow-hidden shadow-2xl">
                <Image
                  src="https://picsum.photos/seed/founder-outdoor/640/800"
                  alt="Gründerin von gflowig"
                  fill
                  className="object-cover object-top"
                  sizes="(max-width: 768px) 320px, 384px"
                />
                {/* Subtle vignette */}
                <div className="absolute inset-0 bg-gradient-to-t from-slate-blue-900/30 to-transparent" />
              </div>

              {/* Floating badge */}
              <div className="absolute -bottom-5 -right-5 bg-white rounded-2xl shadow-xl p-4 border border-sand-100">
                <p className="font-cormorant text-2xl font-medium text-charcoal leading-none">
                  Mit Liebe
                </p>
                <p className="font-inter text-xs text-charcoal/50 mt-1">handgefertigt</p>
              </div>
            </div>
          </div>

          {/* Right: Statement */}
          <div className="lg:col-span-8">
            {/* Overline */}
            <p className="overline mb-8">Die Gründerin · Über gflowig</p>

            {/* Quote mark */}
            <div className="mb-6">
              <QuoteIcon />
            </div>

            {/* Statement Text */}
            <div className="space-y-5 mb-10">
              {paragraphs.map((para, i) => (
                <p
                  key={i}
                  className={`font-inter leading-loose text-charcoal/80 ${
                    i === 0
                      ? 'text-lg sm:text-xl font-light'
                      : 'text-base'
                  }`}
                >
                  {para}
                </p>
              ))}
            </div>

            {/* Signature area */}
            <div className="flex items-center gap-5 pt-8 border-t border-charcoal/10">
              <div>
                <p className="font-cormorant text-2xl font-medium text-charcoal italic">
                  gflowig
                </p>
                <p className="font-inter text-xs text-charcoal/50 mt-0.5 tracking-wide">
                  Gründerin &amp; Designerin
                </p>
              </div>

              <div className="flex gap-3 ml-auto">
                {['Handgefertigt', 'Mit Liebe', 'Premium'].map((tag) => (
                  <span
                    key={tag}
                    className="hidden sm:block font-inter text-xs text-sage-600 bg-sage-50 border border-sage-200 px-3 py-1.5 rounded-full"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
