'use client'

import { useState, useEffect } from 'react'
import Link from 'next/link'

const navLinks = [
  { href: '#kollektion', label: 'Kollektion' },
  { href: '#innovation', label: 'Innovation' },
  { href: '#anleitung', label: 'Anleitung' },
  { href: '#story', label: 'Unsere Story' },
]

function CartIcon() {
  return (
    <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
      <path d="M6 2 3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4z" />
      <line x1="3" y1="6" x2="21" y2="6" />
      <path d="M16 10a4 4 0 0 1-8 0" />
    </svg>
  )
}

function MenuIcon() {
  return (
    <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round">
      <line x1="3" y1="6" x2="21" y2="6" />
      <line x1="3" y1="12" x2="21" y2="12" />
      <line x1="3" y1="18" x2="21" y2="18" />
    </svg>
  )
}

function CloseIcon() {
  return (
    <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round">
      <line x1="18" y1="6" x2="6" y2="18" />
      <line x1="6" y1="6" x2="18" y2="18" />
    </svg>
  )
}

export default function Header() {
  const [scrolled, setScrolled]     = useState(false)
  const [menuOpen, setMenuOpen]     = useState(false)

  useEffect(() => {
    const handler = () => setScrolled(window.scrollY > 40)
    window.addEventListener('scroll', handler, { passive: true })
    return () => window.removeEventListener('scroll', handler)
  }, [])

  return (
    <>
      <header
        className={`
          fixed top-0 left-0 right-0 z-50
          transition-all duration-500 ease-in-out
          ${scrolled
            ? 'bg-warm-white/95 backdrop-blur-md shadow-sm py-3'
            : 'bg-transparent py-5'}
        `}
      >
        <div className="container-wide flex items-center justify-between">
          {/* Logo */}
          <Link
            href="/"
            className={`
              font-cormorant text-2xl font-medium tracking-wide
              transition-colors duration-300
              ${scrolled ? 'text-slate-blue-500' : 'text-white'}
            `}
          >
            gflowig
          </Link>

          {/* Desktop Nav */}
          <nav className="hidden md:flex items-center gap-8">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className={`
                  font-inter text-sm tracking-wide
                  transition-colors duration-300 relative
                  after:absolute after:bottom-0 after:left-0 after:w-0 after:h-px
                  after:transition-all after:duration-300
                  hover:after:w-full
                  ${scrolled
                    ? 'text-charcoal/70 hover:text-charcoal after:bg-charcoal'
                    : 'text-white/80 hover:text-white after:bg-white'}
                `}
              >
                {link.label}
              </Link>
            ))}
          </nav>

          {/* Right Actions */}
          <div className="flex items-center gap-4">
            <button
              aria-label="Warenkorb"
              className={`
                transition-colors duration-300 p-1
                ${scrolled ? 'text-charcoal/70 hover:text-charcoal' : 'text-white/80 hover:text-white'}
              `}
            >
              <CartIcon />
            </button>

            {/* Mobile Menu Toggle */}
            <button
              aria-label="Menü öffnen"
              className={`
                md:hidden transition-colors duration-300 p-1
                ${scrolled ? 'text-charcoal/70 hover:text-charcoal' : 'text-white/80 hover:text-white'}
              `}
              onClick={() => setMenuOpen(true)}
            >
              <MenuIcon />
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Drawer */}
      <div
        className={`
          fixed inset-0 z-[60] transition-all duration-500
          ${menuOpen ? 'visible' : 'invisible'}
        `}
      >
        {/* Backdrop */}
        <div
          className={`absolute inset-0 bg-charcoal/40 backdrop-blur-sm transition-opacity duration-500 ${menuOpen ? 'opacity-100' : 'opacity-0'}`}
          onClick={() => setMenuOpen(false)}
        />

        {/* Drawer Panel */}
        <div
          className={`
            absolute top-0 right-0 h-full w-72 bg-warm-white
            flex flex-col pt-8 pb-12 px-8
            transition-transform duration-500 ease-out
            ${menuOpen ? 'translate-x-0' : 'translate-x-full'}
          `}
        >
          <div className="flex justify-between items-center mb-12">
            <span className="font-cormorant text-xl text-slate-blue-500">gflowig</span>
            <button onClick={() => setMenuOpen(false)} className="text-charcoal/50 hover:text-charcoal transition-colors p-1">
              <CloseIcon />
            </button>
          </div>

          <nav className="flex flex-col gap-6">
            {navLinks.map((link, i) => (
              <Link
                key={link.href}
                href={link.href}
                onClick={() => setMenuOpen(false)}
                className="font-cormorant text-2xl text-charcoal hover:text-slate-blue-500 transition-colors"
                style={{ animationDelay: `${i * 80}ms` }}
              >
                {link.label}
              </Link>
            ))}
          </nav>

          <div className="mt-auto pt-8 border-t border-charcoal/10">
            <p className="overline mb-3">Freiheit in Bewegung</p>
            <a
              href="#kollektion"
              onClick={() => setMenuOpen(false)}
              className="btn-primary w-full justify-center text-center"
            >
              Kollektion entdecken
            </a>
          </div>
        </div>
      </div>
    </>
  )
}
