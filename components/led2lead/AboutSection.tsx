'use client'

import React from 'react'
import { Calendar, Compass, RefreshCw, ShieldCheck, Sparkles } from 'lucide-react'

const HIGHLIGHTS = [
  {
    icon: Compass,
    title: 'Clear Direction',
    text: 'Practical guidance on thinking sharp, taking responsibility, and showing up intentionally.',
  },
  {
    icon: ShieldCheck,
    title: 'Steady Support',
    text: 'Consistent check-ins and real community backing so you are not carrying everything alone.',
  },
  {
    icon: Sparkles,
    title: 'Built For Action',
    text: 'Focused on real habits, clear next steps, and moving together week after week.',
  },
]

export function Led2LeadAboutSection() {
  return (
    <section id="about" className="bg-[#FFFFFF] px-4 py-14 sm:px-8 md:py-20 lg:px-12">
      <div className="mx-auto max-w-7xl">
        {/* Top Row: Narrative + Compact 2027 Hub Strip */}
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-end lg:gap-10">
          <div className="lg:col-span-7">
            <span className="inline-block rounded-full border border-[#251896]/20 bg-[#251896]/5 px-3.5 py-1 font-mono text-xs font-bold uppercase tracking-wider text-[#251896]">
              About Led2Lead
            </span>

            <h2 className="mt-4 text-3xl font-black uppercase leading-[0.98] tracking-tight text-[#251896] sm:text-4xl lg:text-5xl">
              Sparking Light &amp;{' '}
              <span className="text-[#C81E3A]">Stepping Up</span> Together.
            </h2>

            <p
              style={{
                fontFamily:
                  "var(--font-jakarta), 'Plus Jakarta Sans', sans-serif",
              }}
              className="mt-4 max-w-2xl text-sm leading-relaxed text-[#251896]/80 sm:text-base"
            >
              Led2Lead is built for people ready to step into leadership with
              clarity and conviction, whether you are guiding others or shaping
              your own next steps. Instead of hype that fades after a day, we
              pair meaningful gatherings with ongoing weekly calls so everyone
              stays aligned heading into 2027.
            </p>
          </div>

          <div className="rounded-2xl border border-[#251896]/20 bg-[#251896] p-6 text-[#FFFFFF] shadow-lg shadow-[#251896]/10 lg:col-span-5">
            <div className="flex items-center justify-between gap-3">
              <p className="font-mono text-xs font-bold uppercase tracking-widest text-[#22D3EE]">
                2027 Hub Status
              </p>
              <span className="rounded-full bg-[#C81E3A] px-2.5 py-0.5 font-mono text-[10px] font-bold uppercase tracking-wider text-[#FFFFFF]">
                Active
              </span>
            </div>

            <h3 className="mt-2 text-xl font-extrabold">
              Led2Lead Continuity
            </h3>
            <p className="mt-1.5 text-xs leading-relaxed text-[#FFFFFF]/80 sm:text-sm">
              Our previous gathering has wrapped, and the hub now anchors
              ongoing weekly alignment for the 2027 cycle.
            </p>

            <div className="mt-4 grid grid-cols-1 gap-3 border-t border-[#FFFFFF]/15 pt-4 text-xs sm:grid-cols-2">
              <div className="flex items-start gap-2.5">
                <Calendar className="mt-0.5 size-4 shrink-0 text-[#22D3EE]" />
                <div>
                  <span className="block font-mono text-[10px] uppercase text-[#FFFFFF]/65">
                    Cycle
                  </span>
                  <span className="font-semibold text-[#FFFFFF]">
                    2027 Leadership Track
                  </span>
                </div>
              </div>

              <div className="flex items-start gap-2.5">
                <RefreshCw className="mt-0.5 size-4 shrink-0 text-[#22D3EE]" />
                <div>
                  <span className="block font-mono text-[10px] uppercase text-[#FFFFFF]/65">
                    Rhythm
                  </span>
                  <span className="font-semibold text-[#FFFFFF]">
                    52-Week Calls &amp; Check-Ins
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="mt-8 grid grid-cols-1 gap-4 lg:grid-cols-3 md:gap-6">
          {HIGHLIGHTS.map((item) => {
            const Icon = item.icon
            return (
              <div
                key={item.title}
                className="flex flex-col justify-between rounded-2xl border border-[#251896]/15 bg-[#FFFFFF] p-3 lg:p-6 transition hover:border-[#22D3EE]"
              >
                <div>
                  <div className="inline-flex rounded-md lg:rounded-xl bg-[#251896] p-2.5 text-white">
                    <Icon className="size-3 lg:size-4" />
                  </div>
                  <h3 className="mt-2 lg:mt-4 text-base font-extrabold text-[#251896]">
                    {item.title}
                  </h3>
                  <p
                    style={{
                      fontFamily:
                        "var(--font-jakarta), 'Plus Jakarta Sans', sans-serif",
                    }}
                    className="mt-0.5 lg:mt-2 text-sm leading-relaxed text-[#251896]/75"
                  >
                    {item.text}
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

// 'use client'

// import React from 'react'
// import { Calendar, Clock, Compass, MapPin, ShieldCheck, Sparkles } from 'lucide-react'

// const HIGHLIGHTS = [
//   {
//     icon: Compass,
//     title: 'Clear Direction',
//     text: 'Practical guidance on thinking sharp, taking responsibility, and showing up intentionally.',
//   },
//   {
//     icon: ShieldCheck,
//     title: 'Steady Support',
//     text: 'Consistent check-ins and real community backing so you are not carrying everything alone.',
//   },
//   {
//     icon: Sparkles,
//     title: 'Built For Action',
//     text: 'Focused on real habits, clear next steps, and moving together week after week.',
//   },
// ]

// export function Led2LeadAboutSection() {
//   return (
//     <section id="about" className="bg-white px-6 py-16 sm:px-10 md:py-24">
//       <div className="mx-auto max-w-7xl">
//         <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:items-start">
//           <div className="lg:col-span-7">
//             <span className="inline-block rounded-full border border-[#1D4ED8]/20 bg-[#EFF6FF] px-3.5 py-1 font-mono text-xs font-bold uppercase tracking-wider text-[#1D4ED8]">
//               About Led2Lead
//             </span>

//             <h2 className="mt-4 text-3xl font-black uppercase leading-[1.02] tracking-tight text-[#0F294A] sm:text-4xl lg:text-5xl">
//               Sparking Light &amp; <span className="text-[#1D4ED8]">Stepping Up</span> Together.
//             </h2>

//             <p
//               style={{
//                 fontFamily:
//                   "var(--font-jakarta), 'Plus Jakarta Sans', sans-serif",
//               }}
//               className="mt-5 text-base leading-relaxed text-[#475569]"
//             >
//               Led2Lead is built for people ready to step into leadership with
//               clarity and conviction—whether you are guiding others or shaping
//               your own next steps. Instead of hype that fades after a day, we
//               pair meaningful gatherings with ongoing weekly calls so everyone
//               stays aligned.
//             </p>

//             <div className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-3">
//               {HIGHLIGHTS.map((item) => {
//                 const Icon = item.icon
//                 return (
//                   <div
//                     key={item.title}
//                     className="rounded-2xl border border-[#DBEAFE] bg-[#EFF6FF]/50 p-5"
//                   >
//                     <Icon className="size-5 text-[#1D4ED8]" />
//                     <h3 className="mt-3 text-sm font-bold text-[#0F294A]">
//                       {item.title}
//                     </h3>
//                     <p
//                       style={{
//                         fontFamily:
//                           "var(--font-jakarta), 'Plus Jakarta Sans', sans-serif",
//                       }}
//                       className="mt-1.5 text-xs leading-relaxed text-[#475569]"
//                     >
//                       {item.text}
//                     </p>
//                   </div>
//                 )
//               })}
//             </div>
//           </div>

//           {/* Event & Cadence Summary Card */}
//           <div className="rounded-2xl border border-[#DBEAFE] bg-[#0F294A] p-7 text-white shadow-xl shadow-[#0F294A]/10 lg:col-span-5">
//             <p className="font-mono text-xs font-bold uppercase tracking-widest text-[#60A5FA]">
//               Gathering Snapshot
//             </p>
//             <h3 className="mt-2 text-2xl font-extrabold">
//               Led2Lead Conference
//             </h3>
//             <p className="mt-2 text-sm text-slate-300">
//               Anchored by our weekly alignment calls and coming together in
//               person in Lagos.
//             </p>

//             <div className="mt-6 space-y-4 border-t border-white/15 pt-6 text-sm">
//               <div className="flex items-start gap-3">
//                 <Calendar className="mt-0.5 size-4 shrink-0 text-[#60A5FA]" />
//                 <div>
//                   <span className="block font-mono text-[11px] uppercase text-slate-400">
//                     Date
//                   </span>
//                   <span className="font-semibold text-white">
//                     Friday, December 18, 2026
//                   </span>
//                 </div>
//               </div>

//               <div className="flex items-start gap-3">
//                 <Clock className="mt-0.5 size-4 shrink-0 text-[#60A5FA]" />
//                 <div>
//                   <span className="block font-mono text-[11px] uppercase text-slate-400">
//                     Time &amp; Rhythm
//                   </span>
//                   <span className="font-semibold text-white">
//                     10:00 PM • Supported by Weekly Calls
//                   </span>
//                 </div>
//               </div>

//               <div className="flex items-start gap-3">
//                 <MapPin className="mt-0.5 size-4 shrink-0 text-[#60A5FA]" />
//                 <div>
//                   <span className="block font-mono text-[11px] uppercase text-slate-400">
//                     Venue
//                   </span>
//                   <span className="font-semibold text-white">
//                     231 Herbert Macaulay Way, Alagomeji, Yaba, Lagos
//                   </span>
//                 </div>
//               </div>
//             </div>
//           </div>
//         </div>
//       </div>
//     </section>
//   )
// }