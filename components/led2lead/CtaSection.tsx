'use client'

import React from 'react'
import { ArrowUpRight, Sparkles } from 'lucide-react'
import { Led2LeadModalSource } from './types'

interface Led2LeadCtaSectionProps {
  onOpenModal: (source: Led2LeadModalSource) => void
}

export function Led2LeadCtaSection({ onOpenModal }: Led2LeadCtaSectionProps) {
  return (
    <section className="bg-[#FFFFFF] px-4 py-14 sm:px-8 md:py-20 lg:px-12">
      <div className="mx-auto max-w-7xl rounded-3xl border border-[#251896]/20 bg-[#251896] px-6 py-12 text-center text-[#FFFFFF] shadow-xl shadow-[#251896]/15 sm:px-12 md:py-16">
        <span className="inline-flex items-center gap-2 rounded-full border border-[#22D3EE]/35 bg-[#FFFFFF]/10 px-3.5 py-1 font-mono text-[9px] md:text-xs font-bold uppercase tracking-wider text-[#FFFFFF]">
          <Sparkles className="size-3.5 text-[#22D3EE]" />
          <span>52-Week Rhythm • 2027 Cycle</span>
        </span>

        <h2 className="mx-auto mt-5 max-w-2xl text-2xl font-black uppercase leading-tight tracking-tight sm:text-4xl">
          Stay Connected. Move Together.{' '}
          <span className="text-[#22D3EE]">Lead Well.</span>
        </h2>

        <p
          style={{
            fontFamily:
              "var(--font-jakarta), 'Plus Jakarta Sans', sans-serif",
          }}
          className="mx-auto mt-4 max-w-xl text-sm leading-relaxed text-[#FFFFFF]/80 sm:text-base"
        >
          Join the community to stay in the loop on our weekly alignment calls,
          shared check-ins, and leadership resources heading into 2027.
        </p>

        <div className="mt-8 flex flex-col items-stretch justify-center gap-3 sm:flex-row sm:items-center">
          <button
            type="button"
            onClick={() => onOpenModal('led2lead_hero_primary')}
            className="inline-flex cursor-pointer items-center justify-center gap-2 rounded-xl bg-[#C81E3A] px-7 py-3.5 text-xs font-extrabold uppercase tracking-wider text-[#FFFFFF] transition hover:bg-[#9F1239]"
          >
            <span>Join Community</span>
            <ArrowUpRight className="size-4" />
          </button>

          <button
            type="button"
            onClick={() => onOpenModal('led2lead_hero_secondary')}
            className="inline-flex cursor-pointer items-center justify-center gap-2 rounded-xl border border-[#FFFFFF]/30 bg-[#FFFFFF]/10 px-7 py-3.5 text-xs font-bold uppercase tracking-wider text-[#FFFFFF] transition hover:border-[#22D3EE] hover:text-[#22D3EE]"
          >
            <span>Quick Onboarding</span>
          </button>
        </div>
      </div>
    </section>
  )
}

// 'use client'

// import React from 'react'
// import { ArrowUpRight, Sparkles } from 'lucide-react'
// import { Led2LeadModalSource } from './types'

// interface Led2LeadCtaSectionProps {
//   onOpenModal: (source: Led2LeadModalSource) => void
// }

// export function Led2LeadCtaSection({ onOpenModal }: Led2LeadCtaSectionProps) {
//   return (
//     <section className="bg-white px-6 py-16 sm:px-10 md:py-20">
//       <div className="mx-auto max-w-7xl rounded-3xl bg-[#0F294A] px-6 py-12 text-center text-white shadow-xl shadow-[#0F294A]/15 sm:px-12 md:py-16">
//         <span className="inline-flex items-center gap-2 rounded-full border border-[#60A5FA]/30 bg-[#1D4ED8]/30 px-3.5 py-1 font-mono text-xs font-bold uppercase tracking-wider text-[#DBEAFE]">
//           <Sparkles className="size-3.5 text-[#60A5FA]" />
//           <span>Weekly Alignment • Dec 18, 2026</span>
//         </span>

//         <h2 className="mx-auto mt-5 max-w-2xl text-3xl font-black uppercase leading-tight tracking-tight sm:text-4xl">
//           Stay Connected. Move Together.{' '}
//           <span className="text-[#60A5FA]">Lead Well.</span>
//         </h2>

//         <p
//           style={{
//             fontFamily:
//               "var(--font-jakarta), 'Plus Jakarta Sans', sans-serif",
//           }}
//           className="mx-auto mt-4 max-w-xl text-sm leading-relaxed text-slate-300 sm:text-base"
//         >
//           Claim your free pass to stay in the loop on our weekly calls and the
//           December 18 gathering at 231 Herbert Macaulay Way, Alagomeji, Yaba,
//           Lagos.
//         </p>

//         <div className="mt-8 flex flex-col items-stretch justify-center gap-3 sm:flex-row sm:items-center">
//           <button
//             type="button"
//             onClick={() => onOpenModal('led2lead_hero_primary')}
//             className="inline-flex cursor-pointer items-center justify-center gap-2 rounded-xl bg-white px-7 py-3.5 text-xs font-extrabold uppercase tracking-wider text-[#0F294A] transition hover:bg-[#EFF6FF]"
//           >
//             <span>Claim Free Pass</span>
//             <ArrowUpRight className="size-4" />
//           </button>

//           <button
//             type="button"
//             onClick={() => onOpenModal('led2lead_hero_secondary')}
//             className="inline-flex cursor-pointer items-center justify-center gap-2 rounded-xl border border-white/30 bg-[#1D4ED8]/30 px-7 py-3.5 text-xs font-bold uppercase tracking-wider text-white transition hover:border-white hover:bg-[#1D4ED8]/50"
//           >
//             <span>Quick Onboarding</span>
//           </button>
//         </div>
//       </div>
//     </section>
//   )
// }