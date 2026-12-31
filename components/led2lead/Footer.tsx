'use client'

import React from 'react'
import { Phone, ShieldCheck } from 'lucide-react'
import { LED2LEAD_WHATSAPP_GROUP, Led2LeadModalSource } from './types'

interface Led2LeadFooterProps {
  onOpenModal: (source: Led2LeadModalSource) => void
}

export function Led2LeadFooter({ onOpenModal }: Led2LeadFooterProps) {
  return (
    <footer className="border-t border-[#FFFFFF]/12 bg-[#07152B] px-4 pb-4 pt-12 font-poppins text-[#FFFFFF] sm:px-8 md:pb-6 md:pt-16 lg:px-12">
      <div className="mx-auto max-w-7xl">
        <div className="grid grid-cols-1 gap-6 border-b border-[#FFFFFF]/12 pb-6 lg:grid-cols-12 md:gap-12 md:pb-10 lg:pb-14">
          <div className="md:col-span-5">
            <div className="mb-4 flex select-none items-center">
              <img
                src="/Led2leadWhiteLogo.png"
                alt="Led2Lead"
                className="h-8 w-auto max-w-37.5 object-contain sm:h-9 sm:max-w-45 md:h-10 md:max-w-50"
              />
            </div>

            <p className="mb-4 max-w-sm font-sans text-xs font-normal leading-relaxed text-[#FFFFFF]/75 sm:text-sm md:mb-6">
              An ongoing leadership movement anchored by weekly alignment calls,
              shared accountability, and practical growth heading into 2027.
            </p>

            <div className="flex items-center gap-2 font-mono text-[10px] font-semibold text-[#22D3EE] md:text-xs">
              <ShieldCheck className="size-3.5 text-[#22D3EE] md:size-4" />
              <span>52-Week Cadence · 2027 Hub</span>
            </div>
          </div>

          <div className="grid grid-cols-1 gap-8 text-[12px] md:col-span-7 lg:grid-cols-3 md:text-xs">
            <div>
              <span className="mb-1.5 block font-poppins font-bold uppercase tracking-wider text-[#22D3EE] md:mb-3">
                Movement
              </span>
              <ul className="space-y-2.5 font-sans font-normal text-[#FFFFFF]/75">
                <li>
                  <a
                    href="#top"
                    className="cursor-pointer transition-colors hover:text-[#FFFFFF]"
                  >
                    Strategic Leadership
                  </a>
                </li>
                <li>
                  <button
                    type="button"
                    onClick={() => onOpenModal('led2lead_footer_aspiring')}
                    className="cursor-pointer text-left transition-colors hover:text-[#22D3EE]"
                  >
                    For Aspiring Leaders
                  </button>
                </li>
                <li>
                  <button
                    type="button"
                    onClick={() => onOpenModal('led2lead_footer_builders')}
                    className="cursor-pointer text-left transition-colors hover:text-[#22D3EE]"
                  >
                    Builders &amp; Operators
                  </button>
                </li>
              </ul>
            </div>

            <div>
              <span className="mb-1.5 block font-poppins font-bold uppercase tracking-wider text-[#22D3EE] md:mb-3">
                Onboarding
              </span>
              <ul className="space-y-2.5 font-sans font-normal text-[#FFFFFF]/75">
                <li>
                  <button
                    type="button"
                    onClick={() => onOpenModal('led2lead_footer_rsvp')}
                    className="cursor-pointer text-left font-semibold text-[#22D3EE] transition-colors hover:text-[#FFFFFF]"
                  >
                    Join Community
                  </button>
                </li>
                <li>
                  <a
                    href={LED2LEAD_WHATSAPP_GROUP}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="cursor-pointer transition-colors hover:text-[#FFFFFF]"
                  >
                    Led2Lead WhatsApp Group
                  </a>
                </li>
                <li>
                  <a
                    href="/"
                    className="cursor-pointer transition-colors hover:text-[#FFFFFF]"
                  >
                    Aro Victor &amp; Friends
                  </a>
                </li>
              </ul>
            </div>

            <div>
              <span className="mb-1.5 block font-poppins font-bold uppercase tracking-wider text-[#22D3EE] md:mb-3">
                Direct Desk
              </span>
              <ul className="space-y-2.5 font-sans font-normal text-[#FFFFFF]/75">
                <li className="flex items-center gap-1.5 font-poppins font-bold text-[#FFFFFF]">
                  <Phone className="size-3.5 text-[#22D3EE]" />
                  <a
                    href="tel:+2348132498253"
                    className="cursor-pointer transition-colors hover:text-[#22D3EE]"
                  >
                    +234 813 249 8253
                  </a>
                </li>
                <li>
                  <span>Victor (Convener Desk)</span>
                </li>
                <li className="pt-0.5 font-mono text-[11px] text-[#FFFFFF]/55 md:pt-2">
                  <span>Lagos, Nigeria</span>
                </li>
              </ul>
            </div>
          </div>
        </div>

        <div className="flex flex-col items-center justify-center gap-4 pt-4 font-sans text-[8px] text-[#FFFFFF]/55 sm:flex-row md:pt-6 lg:pt-8 md:text-[10px] lg:text-xs">
          <div>
            <span>
              © {new Date().getFullYear()} LED2LEAD BY ARO VICTOR • ALL RIGHTS RESERVED
            </span>
          </div>
        </div>
      </div>
    </footer>
  )
}
