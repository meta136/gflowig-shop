import Link from 'next/link'

function InstagramIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
      <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
      <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
      <line x1="17.5" y1="6.5" x2="17.51" y2="6.5" />
    </svg>
  )
}

function PinterestIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
      <path d="M12 2C6.48 2 2 6.48 2 12c0 4.24 2.65 7.86 6.39 9.29-.09-.78-.17-1.98.04-2.83.18-.76 1.23-5.22 1.23-5.22s-.31-.63-.31-1.56c0-1.46.85-2.56 1.9-2.56.9 0 1.33.67 1.33 1.48 0 .9-.58 2.26-.87 3.52-.25 1.05.52 1.9 1.54 1.9 1.85 0 3.09-2.36 3.09-5.15 0-2.12-1.43-3.7-4-3.7-2.91 0-4.73 2.18-4.73 4.6 0 .84.24 1.43.62 1.89.17.21.2.29.13.53-.04.17-.15.59-.19.75-.06.24-.24.33-.45.24-1.67-.69-2.42-2.55-2.42-4.63 0-3.44 2.9-7.56 8.63-7.56 4.62 0 7.65 3.35 7.65 6.95 0 4.74-2.63 8.29-6.49 8.29-1.3 0-2.52-.7-2.94-1.5l-.83 3.18c-.3 1.14-.89 2.28-1.39 3.17.04 0 .08.01.12.01 5.52 0 10-4.48 10-10S17.52 2 12 2z" />
    </svg>
  )
}

const footerLinks = {
  shop: [
    { href: '#kollektion', label: 'Kollektion' },
    { href: '#', label: 'Bestseller' },
    { href: '#', label: 'Neuheiten' },
  ],
  info: [
    { href: '#story', label: 'Über gflowig' },
    { href: '#anleitung', label: 'Anleitung' },
    { href: '#', label: 'Materialien' },
  ],
  service: [
    { href: '#', label: 'Versand & Rücksendung' },
    { href: '#', label: 'Pflege & Haltbarkeit' },
    { href: '#', label: 'Kontakt' },
  ],
}

export default function Footer() {
  return (
    <footer className="bg-slate-blue-500 text-white">
      {/* Main Footer */}
      <div className="container-wide py-16 lg:py-20">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-10 lg:gap-8">
          {/* Brand Column */}
          <div className="lg:col-span-2">
            <span className="font-cormorant text-3xl font-medium tracking-wide block mb-4">
              gflowig
            </span>
            <p className="font-inter text-sm text-white/65 leading-relaxed max-w-xs mb-8">
              Handgefertigte Stirnbänder für Alltag, Sport und Abenteuer –
              mit Liebe zum Detail und klarem Fokus auf Qualität.
            </p>
            <div className="flex items-center gap-4">
              <a
                href="#"
                aria-label="Instagram"
                className="w-9 h-9 rounded-full border border-white/25 flex items-center justify-center text-white/70 hover:text-white hover:border-white transition-all duration-300"
              >
                <InstagramIcon />
              </a>
              <a
                href="#"
                aria-label="Pinterest"
                className="w-9 h-9 rounded-full border border-white/25 flex items-center justify-center text-white/70 hover:text-white hover:border-white transition-all duration-300"
              >
                <PinterestIcon />
              </a>
            </div>
          </div>

          {/* Link Columns */}
          {Object.entries(footerLinks).map(([group, links]) => (
            <div key={group}>
              <h4 className="overline text-white/40 mb-5">
                {group === 'shop' ? 'Shop' : group === 'info' ? 'Über uns' : 'Service'}
              </h4>
              <ul className="space-y-3">
                {links.map((link) => (
                  <li key={link.href}>
                    <Link
                      href={link.href}
                      className="font-inter text-sm text-white/65 hover:text-white transition-colors duration-300"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="border-t border-white/10">
        <div className="container-wide py-5 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="font-inter text-xs text-white/40">
            © {new Date().getFullYear()} gflowig. Alle Rechte vorbehalten.
          </p>
          <div className="flex items-center gap-6">
            <Link href="#" className="font-inter text-xs text-white/40 hover:text-white/70 transition-colors">Datenschutz</Link>
            <Link href="#" className="font-inter text-xs text-white/40 hover:text-white/70 transition-colors">Impressum</Link>
            <Link href="#" className="font-inter text-xs text-white/40 hover:text-white/70 transition-colors">AGB</Link>
          </div>
        </div>
      </div>
    </footer>
  )
}
