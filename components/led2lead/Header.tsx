'use client'

import React, { useEffect, useState } from 'react'
import Link from 'next/link'
import { ArrowUpRight, Menu, X } from 'lucide-react'
import { Led2LeadModalSource } from './types'

interface Led2LeadHeaderProps {
  onOpenModal: (source: Led2LeadModalSource) => void
}

const NAV_LINKS = [
  { href: '#top', label: 'Home' },
  { href: '#about', label: 'About' },
  { href: '#weekly-calls', label: 'Programs' },
  { href: '#highlights', label: 'Highlights' },
  { href: '#faq', label: 'FAQs' },
]

export function Led2LeadHeader({ onOpenModal }: Led2LeadHeaderProps) {
  const [menuOpen, setMenuOpen] = useState(false)

  useEffect(() => {
    if (!menuOpen) return
    function onKeyDown(e: KeyboardEvent) {
      if (e.key === 'Escape') setMenuOpen(false)
    }
    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  }, [menuOpen])

  return (
    <header className="sticky top-0 z-40 w-full border-b border-[#251896]/12 bg-[#FFFFFF]/95 backdrop-blur-md">
      <div className="flex h-0.75 w-full">
        <div className="flex-1 bg-[#251896]" />
        <div className="flex-1 bg-[#C81E3A]" />
        <div className="flex-1 bg-[#22D3EE]" />
        <div className="flex-1 bg-[#FFFFFF]" />
      </div>

      <div className="mx-auto flex w-full max-w-7xl items-center justify-between px-4 py-1 md:py-3 sm:px-8 lg:px-2">
        <Link
          href="/led2lead"
          onClick={() => setMenuOpen(false)}
          className="flex shrink-0 items-center"
        >
          <img
            src="/Led2LeadLogo.PNG"
            alt="Led2Lead"
            className="h-7 w-auto max-w-32.5 object-contain sm:h-8 sm:max-w-40 md:h-9 md:max-w-47.5"
          />
        </Link>

        <nav className="hidden items-center gap-7 text-xs font-bold text-[#251896]/80 lg:flex">
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="group relative py-1 transition-colors hover:text-[#251896]"
            >
              <span>{link.label}</span>
              <span className="absolute bottom-0 left-0 h-[2.5px] w-0 rounded-full bg-linear-to-r from-[#251896] via-[#C81E3A] to-[#22D3EE] transition-all duration-300 group-hover:w-full" />
            </a>
          ))}
        </nav>

        {/* Desktop CTA + Mobile/Tablet Burger (under 1024px, including 768px) */}
        <div className="flex shrink-0 items-center gap-2.5">
          <button
            type="button"
            onClick={() => onOpenModal('led2lead_hero_primary')}
            className="hidden cursor-pointer items-center gap-1.5 rounded-lg bg-[#C81E3A] px-4 py-2 text-xs font-bold text-[#FFFFFF] shadow-sm shadow-[#C81E3A]/20 transition hover:bg-[#9E162D] lg:inline-flex"
          >
            <span>Join Community</span>
            <ArrowUpRight className="size-3.5 text-[#FFFFFF]" />
          </button>

          <button
            type="button"
            onClick={() => setMenuOpen((prev) => !prev)}
            aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={menuOpen}
            className="inline-flex size-10 cursor-pointer items-center justify-center rounded-lg text-[#251896] transition lg:hidden"
          >
            {menuOpen ? <X className="size-5" /> : <Menu className="size-5" />}
          </button>
        </div>
      </div>

      {menuOpen && (
        <div className="border-t border-[#251896]/12 bg-[#FFFFFF] px-4 py-4 sm:px-8 lg:hidden">
          <nav className="flex flex-col items-center gap-1">
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setMenuOpen(false)}
                className="group relative flex w-full max-w-xs flex-col items-center justify-center rounded-lg px-3 py-2.5 text-center text-sm font-bold text-[#251896]/85 transition hover:bg-[#251896]/5 hover:text-[#251896]"
              >
                <span>{link.label}</span>
                <span className="mt-1 h-0.5 w-0 rounded-full bg-linear-to-r from-[#251896] via-[#C81E3A] to-[#22D3EE] transition-all duration-300 group-hover:w-12" />
              </a>
            ))}
          </nav>

          <div className="mt-3 flex justify-center border-t border-[#251896]/10 pt-3">
            <button
              type="button"
              onClick={() => {
                setMenuOpen(false)
                onOpenModal('led2lead_hero_primary')
              }}
              className="flex w-full max-w-xs cursor-pointer items-center justify-center gap-1.5 rounded-lg bg-[#C81E3A] px-4 py-2.5 text-xs font-bold text-[#FFFFFF] shadow-sm shadow-[#C81E3A]/20 transition hover:bg-[#9E162D]"
            >
              <span>Join Community</span>
              <ArrowUpRight className="size-3.5 text-[#FFFFFF]" />
            </button>
          </div>
        </div>
      )}
    </header>
  )
}