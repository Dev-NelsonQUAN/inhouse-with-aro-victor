'use client'

import React from 'react'
import { ArrowUpRight, CalendarCheck, PhoneCall, RefreshCw, Users } from 'lucide-react'
import { Led2LeadModalSource } from './types'

interface WeeklyCadenceSectionProps {
  onOpenModal: (source: Led2LeadModalSource) => void
}

const WEEKLY_RHYTHM = [
  {
    icon: PhoneCall,
    step: 'WEEKLY LIVE CALL',
    title: 'Consistent Every Week',
    description:
      'We hold a regular weekly call so momentum never fades after a single event. Everyone stays connected, heard, and aligned on the same page.',
  },
  {
    icon: RefreshCw,
    step: 'HANDS-ON ALIGNMENT',
    title: 'Walking Through Together',
    description:
      'Instead of leaving people to figure things out alone, we break down real hurdles, review progress, and keep every member moving at a steady pace.',
  },
  {
    icon: Users,
    step: 'SHARED ACCOUNTABILITY',
    title: 'Nobody Left Behind',
    description:
      'Whether you are catching up on action steps or preparing for key milestones, weekly touchpoints keep you grounded and accountable.',
  },
]

export function Led2LeadWeeklyCadenceSection({ onOpenModal }: WeeklyCadenceSectionProps) {
  return (
    <section
      id="weekly-calls"
      className="border-y border-[#251896]/15 bg-[#FFFFFF] px-6 py-16 sm:px-10 md:py-24"
    >
      <div className="mx-auto max-w-7xl">
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <div className="max-w-2xl">
            <div className="inline-flex items-center gap-2 rounded-full border border-[#251896]/20 bg-[#251896]/5 px-3.5 py-1 font-mono text-xs font-bold uppercase tracking-wider text-[#251896]">
              <CalendarCheck className="size-3.5 text-[#C81E3A]" />
              <span>Not A One-Off • Weekly Rhythm</span>
            </div>

            <h2 className="mt-4 text-3xl font-black uppercase leading-[1.02] tracking-tight text-[#251896] sm:text-4xl lg:text-5xl">
              Weekly Calls That Keep{' '}
              <span className="text-[#C81E3A]">Everyone On One Page.</span>
            </h2>

            <p
              style={{
                fontFamily:
                  "var(--font-jakarta), 'Plus Jakarta Sans', sans-serif",
              }}
              className="mt-4 text-sm leading-relaxed text-[#251896]/75 sm:text-base"
            >
              This is not a one-time moment where you show up once and get
              left on your own. We run consistent weekly calls to check in,
              hold hands through practical steps, and move the whole group
              forward together.
            </p>
          </div>

          <button
            type="button"
            onClick={() => onOpenModal('led2lead_hero_secondary')}
            className="inline-flex w-fit cursor-pointer items-center gap-2 rounded-xl bg-[#C81E3A] px-6 py-3.5 text-xs font-bold uppercase tracking-wider text-[#FFFFFF] shadow-md transition hover:bg-[#9F1239]"
          >
            <span>Join Weekly Onboarding</span>
            <ArrowUpRight className="size-4" />
          </button>
        </div>

        <div className="mt-12 grid grid-cols-1 gap-3 lg:gap-6 lg:grid-cols-3">
          {WEEKLY_RHYTHM.map((item) => {
            const Icon = item.icon
            return (
              <div
                key={item.title}
                className="flex flex-col justify-between rounded-2xl border border-[#251896]/15 bg-[#FFFFFF] p-4 lg:p-7 shadow-xs transition hover:border-[#22D3EE] hover:shadow-lg hover:shadow-[#251896]/10"
              >
                <div>
                  <div className="flex items-center justify-between">
                    <span className="rounded-md bg-[#251896]/8 px-2.5 py-1 font-mono text-[11px] font-bold tracking-wider text-[#251896]">
                      {item.step}
                    </span>
                    <div className="rounded-xl bg-[#251896] p-2.5 text-white">
                      <Icon className="size-4" />
                    </div>
                  </div>

                  <h3 className="mt-2 lg:mt-5 text-lg font-extrabold text-[#251896]">
                    {item.title}
                  </h3>

                  <p
                    style={{
                      fontFamily:
                        "var(--font-jakarta), 'Plus Jakarta Sans', sans-serif",
                    }}
                    className="mt-1 lg:mt-3 text-sm leading-relaxed text-[#251896]/75"
                  >
                    {item.description}
                  </p>
                </div>
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}