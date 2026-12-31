'use client'

import React, { useState } from 'react'
import { Led2LeadHeader } from '@/components/led2lead/Header'
import { Led2LeadHeroSection } from '@/components/led2lead/HeroSection'
import { Led2LeadWeeklyCadenceSection } from '@/components/led2lead/WeeklyCadenceSection'
import { HighlightsSection } from '@/components/led2lead/HighlightsSection'
import { Led2LeadAboutSection } from '@/components/led2lead/AboutSection'
import { Led2LeadFaqSection } from '@/components/led2lead/FaqSection'
import { Led2LeadCtaSection } from '@/components/led2lead/CtaSection'
import { Led2LeadOnboardingModal } from '@/components/led2lead/OnboardingModal'
import { Led2LeadFooter } from '@/components/led2lead/Footer'
import { Led2LeadModalSource } from '@/components/led2lead/types'

export default function Led2LeadPage() {
  const [modalOpen, setModalOpen] = useState(false)
  const [modalSource, setModalSource] = useState<Led2LeadModalSource>('led2lead_hero_primary')

  function handleOpenModal(source: Led2LeadModalSource = 'led2lead_hero_primary') {
    setModalSource(source)
    setModalOpen(true)
  }

  return (
    <div className="min-h-screen bg-[#FFFFFF] font-poppins text-[#251896]">
      <Led2LeadHeader onOpenModal={handleOpenModal} />
      <main>
        <Led2LeadHeroSection onOpenModal={handleOpenModal} />
        <Led2LeadWeeklyCadenceSection onOpenModal={handleOpenModal} />
        <HighlightsSection />
        <Led2LeadAboutSection />
        <Led2LeadFaqSection />
        <Led2LeadCtaSection onOpenModal={handleOpenModal} />
      </main>
      <Led2LeadFooter onOpenModal={handleOpenModal} />
      <Led2LeadOnboardingModal
        isOpen={modalOpen}
        onClose={() => setModalOpen(false)}
        source={modalSource}
      />
    </div>
  )
}

// 'use client'

// import React, { useState } from 'react'
// import { Led2LeadHeader } from '@/components/led2lead/Header'
// import { Led2LeadHeroSection } from '@/components/led2lead/HeroSection'
// import { Led2LeadWeeklyCadenceSection } from '@/components/led2lead/WeeklyCadenceSection'
// import { Led2LeadAboutSection } from '@/components/led2lead/AboutSection'
// import { Led2LeadFaqSection } from '@/components/led2lead/FaqSection'
// import { Led2LeadCtaSection } from '@/components/led2lead/CtaSection'
// import { Led2LeadOnboardingModal } from '@/components/led2lead/OnboardingModal'
// import { Led2LeadFooter } from '@/components/led2lead/Footer'
// import { Led2LeadModalSource } from '@/components/led2lead/types'

// export default function Led2LeadPage() {
//   const [modalOpen, setModalOpen] = useState(false)
//   const [modalSource, setModalSource] = useState<Led2LeadModalSource>('led2lead_hero_primary')

//   function handleOpenModal(source: Led2LeadModalSource = 'led2lead_hero_primary') {
//     setModalSource(source)
//     setModalOpen(true)
//   }

//   return (
//     <div className="min-h-screen bg-white font-poppins text-[#0F294A]">
//       <Led2LeadHeader onOpenModal={handleOpenModal} />
//       <main>
//         <Led2LeadHeroSection onOpenModal={handleOpenModal} />
//         <Led2LeadWeeklyCadenceSection onOpenModal={handleOpenModal} />
//         <Led2LeadAboutSection />
//         <Led2LeadFaqSection />
//         <Led2LeadCtaSection onOpenModal={handleOpenModal} />
//       </main>
//       <Led2LeadFooter onOpenModal={handleOpenModal} />
//       <Led2LeadOnboardingModal
//         isOpen={modalOpen}
//         onClose={() => setModalOpen(false)}
//         source={modalSource}
//       />
//     </div>
//   )
// }


// // 'use client'

// // import React, { useState } from 'react'
// // import { Led2LeadHeader } from '@/components/led2lead/Header'
// // import { Led2LeadHeroSection } from '@/components/led2lead/HeroSection'
// // import { Led2LeadOnboardingModal } from '@/components/led2lead/OnboardingModal'
// // import { Led2LeadFooter } from '@/components/led2lead/Footer'
// // import { Led2LeadModalSource } from '@/components/led2lead/types'

// // export default function Led2LeadPage() {
// //   const [modalOpen, setModalOpen] = useState(false)
// //   const [modalSource, setModalSource] = useState<Led2LeadModalSource>('led2lead_hero_primary')

// //   function handleOpenModal(source: Led2LeadModalSource = 'led2lead_hero_primary') {
// //     setModalSource(source)
// //     setModalOpen(true)

// //   }

// //   return (
// //     <div className="min-h-screen bg-white font-poppins text-[#0F294A]">
// //       <Led2LeadHeader onOpenModal={handleOpenModal} />
// //       <main>
// //         <Led2LeadHeroSection onOpenModal={handleOpenModal} />
// //       </main>
// //       <Led2LeadFooter onOpenModal={handleOpenModal} />
// //       <Led2LeadOnboardingModal
// //         isOpen={modalOpen}
// //         onClose={() => setModalOpen(false)}
// //         source={modalSource}
// //       />
// //     </div>
// //   )
// // }

// // // 'use client'

// // // import React, { useEffect, useState } from 'react'
// // // import {
// // //   ArrowUpRight,
// // //   Calendar,
// // //   Check,
// // //   Compass,
// // //   Crown,
// // //   Loader2,
// // //   MapPin,
// // //   Menu,
// // //   MessageCircle,
// // //   Shield,
// // //   Sparkles,
// // //   Target,
// // //   Users,
// // //   X,
// // // } from 'lucide-react'

// // // const LED2LEAD_WHATSAPP_GROUP = 'https://chat.whatsapp.com/Ew8jcCAJQlN97ycW1b0UHn'

// // // // Replace FOUNDER_PORTRAIT_URL with Aro Victor's official portrait (transparent PNG or clean editorial shot)
// // // const FOUNDER_PORTRAIT_URL =
// // //   'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?q=80&w=1000&auto=format&fit=crop'
// // // const CHESS_BACKDROP_URL =
// // //   'https://images.unsplash.com/photo-1529699211952-734e80c4d42b?q=80&w=1200&auto=format&fit=crop'

// // // const PILLARS = [
// // //   {
// // //     step: '01',
// // //     title: 'Strategic Foresight',
// // //     subtitle: 'Think three moves ahead',
// // //     desc: 'Move beyond reactive hustle. Learn how high-agency leaders read rooms, allocate leverage, and make calm decisions when stakes are high.',
// // //   },
// // //   {
// // //     step: '02',
// // //     title: 'Character & Ownership',
// // //     subtitle: 'Lead before the title arrives',
// // //     desc: 'Practical standards for accountability, integrity, and carrying real weight across teams, startups, and communities in Lagos.',
// // //   },
// // //   {
// // //     step: '03',
// // //     title: 'High-Conviction Network',
// // //     subtitle: 'Rooms that compound',
// // //     desc: 'Sit beside emerging founders, team leads, and ambitious builders who treat execution and personal growth as non-negotiable.',
// // //   },
// // // ]

// // // const EXPERIENCE_BLOCKS = [
// // //   {
// // //     tag: 'SESSION I',
// // //     title: 'The Leadership Standard',
// // //     desc: 'Unfiltered keynote conversations on building trust, leading peers, and navigating early-stage pressure without losing your compass.',
// // //   },
// // //   {
// // //     tag: 'SESSION II',
// // //     title: 'Live Strategy & Case Rooms',
// // //     desc: 'Real breakdowns of leadership bottlenecks—hiring, communication, conflict, and turning vision into repeatable execution.',
// // //   },
// // //   {
// // //     tag: 'SESSION III',
// // //     title: 'The Builders Mixer',
// // //     desc: 'Intentional connections with founders, operators, and fellow aspiring leaders before the year closes.',
// // //   },
// // // ]

// // // interface Led2LeadModalProps {
// // //   isOpen: boolean
// // //   onClose: () => void
// // //   source: string
// // // }

// // // function Led2LeadModal({ isOpen, onClose, source }: Led2LeadModalProps) {
// // //   const [fullName, setFullName] = useState('')
// // //   const [phone, setPhone] = useState('')
// // //   const [email, setEmail] = useState('')
// // //   const [brandOrHandle, setBrandOrHandle] = useState('')
// // //   const [status, setStatus] = useState<'idle' | 'loading' | 'success'>('idle')

// // //   useEffect(() => {
// // //     if (!isOpen) return

// // //     function handleKeyDown(e: KeyboardEvent) {
// // //       if (e.key === 'Escape') {
// // //         setStatus('idle')
// // //         onClose()
// // //       }
// // //     }

// // //     window.addEventListener('keydown', handleKeyDown)
// // //     return () => window.removeEventListener('keydown', handleKeyDown)
// // //   }, [isOpen, onClose])

// // //   function handleClose() {
// // //     setStatus('idle')
// // //     onClose()
// // //   }

// // //   async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
// // //     e.preventDefault()
// // //     setStatus('loading')

// // //     const googleScriptUrl = process.env.NEXT_PUBLIC_GOOGLE_SCRIPT_URL || ''
// // //     const payload = {
// // //       tier: 'open',
// // //       movement: 'led2lead',
// // //       eventDate: '2026-12-18',
// // //       source,
// // //       fullName,
// // //       email,
// // //       phone,
// // //       brandOrHandle,
// // //       submittedAt: new Date().toISOString(),
// // //     }

// // //     try {
// // //       if (googleScriptUrl) {
// // //         await fetch(googleScriptUrl, {
// // //           method: 'POST',
// // //           headers: { 'Content-Type': 'text/plain;charset=utf-8' },
// // //           body: JSON.stringify(payload),
// // //         })
// // //       }
// // //       setFullName('')
// // //       setPhone('')
// // //       setEmail('')
// // //       setBrandOrHandle('')
// // //       setStatus('success')
// // //     } catch {
// // //       setStatus('success')
// // //     }
// // //   }

// // //   if (!isOpen) return null

// // //   return (
// // //     <div
// // //       role="dialog"
// // //       aria-modal="true"
// // //       aria-labelledby="led2lead-modal-title"
// // //       onClick={handleClose}
// // //       className="fixed inset-0 z-50 flex items-center justify-center bg-[#07152B]/75 p-4 backdrop-blur-md"
// // //     >
// // //       <div
// // //         onClick={(e) => e.stopPropagation()}
// // //         className="relative max-h-[90vh] w-full max-w-lg overflow-y-auto rounded-3xl border border-[#1D4ED8]/20 bg-white p-6 text-[#0F172A] shadow-2xl sm:p-8"
// // //       >
// // //         <div className="mb-5 flex items-center justify-between border-b border-[#0F294A]/10 pb-3.5">
// // //           <span className="inline-flex items-center gap-1.5 rounded-full bg-[#EFF6FF] px-3 py-1 text-[10px] font-semibold uppercase tracking-widest text-[#1D4ED8]">
// // //             <Crown className="size-3.5" />
// // //             <span>Led2Lead · Dec 18, Lagos</span>
// // //           </span>

// // //           <button
// // //             type="button"
// // //             onClick={handleClose}
// // //             aria-label="Close modal"
// // //             className="cursor-pointer rounded-full border border-[#0F294A]/15 p-2 text-[#475569] transition-colors hover:bg-[#EFF6FF] hover:text-[#0F294A] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1D4ED8]"
// // //           >
// // //             <X className="size-4" />
// // //           </button>
// // //         </div>

// // //         {status === 'success' ? (
// // //           <div className="flex flex-col items-center py-6 text-center">
// // //             <div className="mb-4 flex size-13 items-center justify-center rounded-full bg-[#1D4ED8] text-white shadow-lg shadow-[#1D4ED8]/25">
// // //               <Check className="size-6" />
// // //             </div>
// // //             <h3 className="text-xl font-bold text-[#0F294A] sm:text-2xl">
// // //               You&apos;re On the Led2Lead List
// // //             </h3>
// // //             <p className="mt-2 max-w-sm text-xs leading-relaxed text-[#475569]">
// // //               Your spot is logged. Join the official Led2Lead WhatsApp community below for venue details and pre-event briefings:
// // //             </p>
// // //             <a
// // //               href={LED2LEAD_WHATSAPP_GROUP}
// // //               target="_blank"
// // //               rel="noopener noreferrer"
// // //               className="mt-6 flex w-full cursor-pointer items-center justify-center gap-2 rounded-full bg-[#1D4ED8] px-5 py-3.5 text-xs font-semibold uppercase tracking-wider text-white shadow-md shadow-[#1D4ED8]/20 transition-all hover:bg-[#1E40AF] active:scale-[0.98]"
// // //             >
// // //               <MessageCircle className="size-4" />
// // //               <span>Join Led2Lead WhatsApp Group</span>
// // //               <ArrowUpRight className="size-4" />
// // //             </a>
// // //           </div>
// // //         ) : (
// // //           <div>
// // //             <h3
// // //               id="led2lead-modal-title"
// // //               className="text-2xl font-bold tracking-tight text-[#0F294A]"
// // //             >
// // //               Claim Your Led2Lead Pass
// // //             </h3>
// // //             <p className="mt-1.5 text-xs leading-relaxed text-[#475569] sm:text-sm">
// // //               Built for leaders, aspiring leaders, and builders stepping into bigger responsibility on December 18.
// // //             </p>

// // //             <form onSubmit={handleSubmit} className="mt-5 flex flex-col gap-3.5">
// // //               <div>
// // //                 <label
// // //                   htmlFor="l2l-name"
// // //                   className="mb-1 block text-[11px] font-semibold uppercase tracking-wider text-[#0F294A]"
// // //                 >
// // //                   Full Name *
// // //                 </label>
// // //                 <input
// // //                   id="l2l-name"
// // //                   type="text"
// // //                   required
// // //                   value={fullName}
// // //                   onChange={(e) => setFullName(e.target.value)}
// // //                   placeholder="Victor Aro"
// // //                   className="w-full rounded-xl border border-[#0F294A]/20 bg-[#F8FAFC] px-3.5 py-2.5 text-sm text-[#0F172A] transition-colors focus:border-[#1D4ED8] focus:bg-white focus:outline-none focus-visible:ring-2 focus-visible:ring-[#1D4ED8]/30"
// // //                 />
// // //               </div>

// // //               <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
// // //                 <div>
// // //                   <label
// // //                     htmlFor="l2l-phone"
// // //                     className="mb-1 block text-[11px] font-semibold uppercase tracking-wider text-[#0F294A]"
// // //                   >
// // //                     WhatsApp Phone *
// // //                   </label>
// // //                   <input
// // //                     id="l2l-phone"
// // //                     type="tel"
// // //                     required
// // //                     value={phone}
// // //                     onChange={(e) => setPhone(e.target.value)}
// // //                     placeholder="+234..."
// // //                     className="w-full rounded-xl border border-[#0F294A]/20 bg-[#F8FAFC] px-3.5 py-2.5 text-sm text-[#0F172A] transition-colors focus:border-[#1D4ED8] focus:bg-white focus:outline-none focus-visible:ring-2 focus-visible:ring-[#1D4ED8]/30"
// // //                   />
// // //                 </div>

// // //                 <div>
// // //                   <label
// // //                     htmlFor="l2l-email"
// // //                     className="mb-1 block text-[11px] font-semibold uppercase tracking-wider text-[#0F294A]"
// // //                   >
// // //                     Email Address *
// // //                   </label>
// // //                   <input
// // //                     id="l2l-email"
// // //                     type="email"
// // //                     required
// // //                     value={email}
// // //                     onChange={(e) => setEmail(e.target.value)}
// // //                     placeholder="you@example.com"
// // //                     className="w-full rounded-xl border border-[#0F294A]/20 bg-[#F8FAFC] px-3.5 py-2.5 text-sm text-[#0F172A] transition-colors focus:border-[#1D4ED8] focus:bg-white focus:outline-none focus-visible:ring-2 focus-visible:ring-[#1D4ED8]/30"
// // //                   />
// // //                 </div>
// // //               </div>

// // //               <div>
// // //                 <label
// // //                   htmlFor="l2l-role"
// // //                   className="mb-1 block text-[11px] font-semibold uppercase tracking-wider text-[#0F294A]"
// // //                 >
// // //                   Brand / Company / Role (Optional)
// // //                 </label>
// // //                 <input
// // //                   id="l2l-role"
// // //                   type="text"
// // //                   value={brandOrHandle}
// // //                   onChange={(e) => setBrandOrHandle(e.target.value)}
// // //                   placeholder="e.g. Aspiring leader, Founder, Team lead"
// // //                   className="w-full rounded-xl border border-[#0F294A]/20 bg-[#F8FAFC] px-3.5 py-2.5 text-sm text-[#0F172A] transition-colors focus:border-[#1D4ED8] focus:bg-white focus:outline-none focus-visible:ring-2 focus-visible:ring-[#1D4ED8]/30"
// // //                 />
// // //               </div>

// // //               <button
// // //                 type="submit"
// // //                 disabled={status === 'loading'}
// // //                 className="mt-2 flex w-full cursor-pointer items-center justify-center gap-2 rounded-full bg-[#1D4ED8] px-5 py-3.5 text-xs font-semibold uppercase tracking-wider text-white shadow-md shadow-[#1D4ED8]/20 transition-all hover:bg-[#1E40AF] active:scale-[0.98] disabled:cursor-not-allowed disabled:opacity-70"
// // //               >
// // //                 {status === 'loading' ? (
// // //                   <>
// // //                     <Loader2 className="size-4 animate-spin" />
// // //                     <span>Reserving Your Spot...</span>
// // //                   </>
// // //                 ) : (
// // //                   <>
// // //                     <span>Confirm Free RSVP</span>
// // //                     <ArrowUpRight className="size-4" />
// // //                   </>
// // //                 )}
// // //               </button>
// // //             </form>
// // //           </div>
// // //         )}
// // //       </div>
// // //     </div>
// // //   )
// // // }

// // // export default function Led2LeadPage() {
// // //   const [menuOpen, setMenuOpen] = useState(false)
// // //   const [modalOpen, setModalOpen] = useState(false)
// // //   const [modalSource, setModalSource] = useState('led2lead_hero')

// // //   function openModal(source: string) {
// // //     setModalSource(source)
// // //     setModalOpen(true)
// // //   }

// // //   return (
// // //     <div className="min-h-screen bg-[#F8FAFC] font-poppins text-[#0F172A] selection:bg-[#1D4ED8] selection:text-white">
// // //       {/* Sticky Glass Header */}
// // //       <header className="sticky top-0 z-40 w-full border-b border-[#0F294A]/10 bg-white/85 backdrop-blur-xl">
// // //         <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4 lg:px-12">
// // //           <a
// // //             href="#top"
// // //             className="cursor-pointer flex items-center gap-3 text-lg font-bold tracking-tight text-[#0F294A]"
// // //           >
// // //             <span className="grid size-9 place-items-center rounded-xl bg-[#0F294A] text-xs font-bold tracking-wider text-white shadow-sm">
// // //               L2L
// // //             </span>
// // //             <div className="leading-none">
// // //               <span className="block text-base font-bold text-[#0F294A]">Led2Lead</span>
// // //               <span className="text-[10px] font-medium uppercase tracking-widest text-[#1D4ED8]">
// // //                 By Aro Victor
// // //               </span>
// // //             </div>
// // //           </a>

// // //           <nav className="hidden items-center gap-8 text-xs font-semibold uppercase tracking-wider text-[#334155] md:flex">
// // //             <a href="#vision" className="cursor-pointer transition-colors hover:text-[#1D4ED8]">
// // //               The Vision
// // //             </a>
// // //             <a href="#pillars" className="cursor-pointer transition-colors hover:text-[#1D4ED8]">
// // //               Pillars
// // //             </a>
// // //             <a href="#experience" className="cursor-pointer transition-colors hover:text-[#1D4ED8]">
// // //               Dec 18 Flow
// // //             </a>
// // //             <button
// // //               type="button"
// // //               onClick={() => openModal('led2lead_header_cta')}
// // //               className="cursor-pointer inline-flex items-center gap-1.5 rounded-full bg-[#1D4ED8] px-5 py-2.5 text-xs font-semibold uppercase tracking-wider text-white shadow-md shadow-[#1D4ED8]/20 transition-all hover:bg-[#1E40AF] active:scale-[0.98]"
// // //             >
// // //               Reserve Seat <ArrowUpRight className="size-3.5" />
// // //             </button>
// // //           </nav>

// // //           <button
// // //             type="button"
// // //             aria-label="Toggle navigation menu"
// // //             onClick={() => setMenuOpen(!menuOpen)}
// // //             className="cursor-pointer rounded-full border border-[#0F294A]/15 p-2 text-[#0F294A] md:hidden"
// // //           >
// // //             {menuOpen ? <X className="size-5" /> : <Menu className="size-5" />}
// // //           </button>
// // //         </div>

// // //         {menuOpen && (
// // //           <div className="flex flex-col gap-4 border-b border-[#0F294A]/10 bg-white px-6 py-5 text-xs font-semibold uppercase tracking-wider text-[#0F294A] md:hidden">
// // //             <a href="#vision" onClick={() => setMenuOpen(false)} className="cursor-pointer hover:text-[#1D4ED8]">
// // //               The Vision
// // //             </a>
// // //             <a href="#pillars" onClick={() => setMenuOpen(false)} className="cursor-pointer hover:text-[#1D4ED8]">
// // //               Pillars
// // //             </a>
// // //             <a href="#experience" onClick={() => setMenuOpen(false)} className="cursor-pointer hover:text-[#1D4ED8]">
// // //               Dec 18 Flow
// // //             </a>
// // //             <button
// // //               type="button"
// // //               onClick={() => {
// // //                 setMenuOpen(false)
// // //                 openModal('led2lead_mobile_nav')
// // //               }}
// // //               className="cursor-pointer rounded-full bg-[#1D4ED8] px-5 py-3 text-white"
// // //             >
// // //               Reserve Seat
// // //             </button>
// // //           </div>
// // //         )}
// // //       </header>

// // //       {/* Flagship Editorial Hero — Founder in Same Slot with Strategic Chess Backdrop */}
// // //       <section
// // //         id="top"
// // //         className="relative mx-auto grid max-w-7xl gap-12 px-6 pb-20 pt-12 lg:grid-cols-12 lg:items-center lg:px-12 lg:pb-28 lg:pt-20"
// // //       >
// // //         {/* Left Column */}
// // //         <div className="z-10 lg:col-span-7">
// // //           <div className="mb-6 inline-flex flex-wrap items-center gap-2 rounded-full border border-[#1D4ED8]/25 bg-[#EFF6FF] px-4 py-1.5 text-[11px] font-semibold uppercase tracking-widest text-[#1D4ED8]">
// // //             <Calendar className="size-3.5" />
// // //             <span>December 18 · Lagos</span>
// // //             <span className="text-[#1D4ED8]/40">•</span>
// // //             <span>Open Leadership Conference</span>
// // //           </div>

// // //           <h1 className="text-4xl font-bold leading-[1.07] tracking-tight text-[#0F294A] sm:text-5xl lg:text-[4.25rem]">
// // //             Master the Board.<br />
// // //             <span className="font-normal italic text-[#1D4ED8]">Lead</span> What Comes Next.
// // //           </h1>

// // //           <p className="mt-6 max-w-xl text-sm font-normal leading-relaxed text-[#475569] sm:text-base">
// // //             Led2Lead is a dedicated movement for leaders, aspiring founders, and high-agency builders—designed to sharpen how you think, decide, and carry real responsibility in the rooms that matter.
// // //           </p>

// // //           {/* Action Buttons */}
// // //           <div className="mt-8 flex flex-col gap-3.5 sm:flex-row sm:items-center">
// // //             <button
// // //               type="button"
// // //               onClick={() => openModal('led2lead_hero_primary')}
// // //               className="cursor-pointer group inline-flex h-13 items-center justify-center rounded-full bg-[#1D4ED8] px-7 text-xs font-semibold uppercase tracking-wider text-white shadow-lg shadow-[#1D4ED8]/25 transition-all duration-300 hover:scale-[1.02] hover:bg-[#1E40AF] active:scale-[0.98]"
// // //             >
// // //               Claim Free Leadership Pass
// // //               <ArrowUpRight className="ml-2 size-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
// // //             </button>

// // //             <a
// // //               href="#pillars"
// // //               className="cursor-pointer inline-flex h-13 items-center justify-center rounded-full border border-[#0F294A]/20 bg-white px-7 text-xs font-semibold uppercase tracking-wider text-[#0F294A] transition-all duration-300 hover:border-[#1D4ED8]/40 hover:bg-[#EFF6FF] active:scale-[0.98]"
// // //             >
// // //               Explore The Pillars
// // //             </a>
// // //           </div>

// // //           {/* Micro Social Proof Bar */}
// // //           <div className="mt-10 flex items-center gap-4 border-t border-[#0F294A]/10 pt-6">
// // //             <div className="flex -space-x-2.5">
// // //               <span className="grid size-9 place-items-center rounded-full border-2 border-[#F8FAFC] bg-[#0F294A] text-[10px] font-bold text-white">
// // //                 AV
// // //               </span>
// // //               <span className="grid size-9 place-items-center rounded-full border-2 border-[#F8FAFC] bg-[#1D4ED8] text-[10px] font-bold text-white">
// // //                 L2L
// // //               </span>
// // //               <span className="grid size-9 place-items-center rounded-full border-2 border-[#F8FAFC] bg-[#3B82F6] text-[10px] font-bold text-white">
// // //                 18
// // //               </span>
// // //             </div>
// // //             <p className="text-xs leading-snug text-[#475569]">
// // //               Convened by <strong className="font-semibold text-[#0F294A]">Aro Victor</strong>.<br />
// // //               Built for emerging leaders and operators across Lagos.
// // //             </p>
// // //           </div>
// // //         </div>

// // //         {/* Right Column — Founder Portrait Layered Over Strategic Chess Backdrop */}
// // //         <div className="relative flex w-full items-center justify-center lg:col-span-5">
// // //           {/* Ambient Blue Glows */}
// // //           <div className="pointer-events-none absolute -right-10 -top-10 size-64 rounded-full bg-[#1D4ED8]/20 blur-3xl" />
// // //           <div className="pointer-events-none absolute -bottom-10 -left-10 size-64 rounded-full bg-[#0F294A]/25 blur-3xl" />

// // //           <div className="relative w-full overflow-hidden rounded-3xl border border-[#0F294A]/20 bg-[#07152B] shadow-2xl">
// // //             <div className="relative h-115 w-full overflow-hidden">
// // //               {/* Layer 1: Strategic Chess Board Backdrop */}
// // //               <img
// // //                 src={CHESS_BACKDROP_URL}
// // //                 alt="Strategic chess board backdrop"
// // //                 className="absolute inset-0 h-full w-full scale-105 object-cover opacity-35 mix-blend-luminosity"
// // //               />

// // //               {/* Layer 2: Deep Royal Navy Atmospheric Wash */}
// // //               <div className="absolute inset-0 bg-radial from-[#1D4ED8]/30 via-[#0B2244]/75 to-[#07152B]/95" />

// // //               {/* Layer 3: Subtle Architectural Chess Grid Accent */}
// // //               <div
// // //                 aria-hidden="true"
// // //                 className="pointer-events-none absolute inset-0 opacity-15"
// // //                 style={{
// // //                   backgroundImage:
// // //                     'linear-gradient(to right, rgba(255,255,255,0.18) 1px, transparent 1px), linear-gradient(to bottom, rgba(255,255,255,0.18) 1px, transparent 1px)',
// // //                   backgroundSize: '44px 44px',
// // //                 }}
// // //               />

// // //               {/* Layer 4: Founder Foreground Portrait */}
// // //               <img
// // //                 src={FOUNDER_PORTRAIT_URL}
// // //                 alt="Aro Victor - Convener of Led2Lead"
// // //                 className="relative z-10 h-full w-full object-cover object-top transition-transform duration-700 hover:scale-[1.03]"
// // //               />

// // //               {/* Bottom Fade for Glass Card Legibility */}
// // //               <div className="absolute inset-0 z-20 bg-linear-to-t from-[#07152B] via-[#07152B]/35 to-transparent" />
// // //             </div>

// // //             {/* Floating Frosted Blue Glass Convener Card */}
// // //             <div className="absolute inset-x-4 bottom-4 z-30 rounded-2xl border border-white/20 bg-[#0B2244]/85 p-5 text-white shadow-xl backdrop-blur-xl">
// // //               <div className="flex items-center justify-between text-[11px] font-semibold uppercase tracking-widest text-[#93C5FD]">
// // //                 <span>Convener · Led2Lead</span>
// // //                 <span className="rounded-full border border-white/15 bg-white/10 px-2.5 py-0.5 text-[10px] text-white">
// // //                   Aro Victor
// // //                 </span>
// // //               </div>

// // //               <p className="mt-2.5 text-xs font-light leading-relaxed text-white/90">
// // //                 &ldquo;Leadership isn&apos;t noise or titles. It&apos;s seeing the board clearly, taking ownership early, and lifting everyone in your room.&rdquo;
// // //               </p>

// // //               <div className="mt-3.5 flex items-center justify-between border-t border-white/10 pt-3 text-[10px] uppercase tracking-widest text-white/60">
// // //                 <span className="inline-flex items-center gap-1.5">
// // //                   <MapPin className="size-3 text-[#60A5FA]" /> Lagos · Dec 18
// // //                 </span>
// // //                 <Sparkles className="size-3.5 text-[#60A5FA]" />
// // //               </div>
// // //             </div>
// // //           </div>
// // //         </div>
// // //       </section>

// // //       {/* Deep Navy Strategy Band (Mirrors Dark Showcase Section on Main Site) */}
// // //       <section id="vision" className="relative bg-[#07152B] px-6 py-20 text-white lg:px-12 lg:py-28">
// // //         <div className="mx-auto max-w-7xl">
// // //           <div className="grid items-center gap-12 lg:grid-cols-12">
// // //             <div className="lg:col-span-5">
// // //               <span className="inline-flex items-center gap-1.5 rounded-full border border-[#60A5FA]/30 bg-[#1D4ED8]/20 px-3.5 py-1 text-[11px] font-semibold uppercase tracking-widest text-[#93C5FD]">
// // //                 <Compass className="size-3.5" /> The Movement
// // //               </span>
// // //               <h2 className="mt-4 text-3xl font-bold leading-tight sm:text-4xl">
// // //                 Every move counts.<br />
// // //                 <span className="font-normal italic text-[#60A5FA]">Lead with clarity.</span>
// // //               </h2>
// // //               <p className="mt-4 text-sm font-light leading-relaxed text-white/75">
// // //                 Whether you are leading a team today or preparing for the seat you want next year, Led2Lead strips away surface-level motivation and focuses on real leadership posture.
// // //               </p>
// // //               <button
// // //                 type="button"
// // //                 onClick={() => openModal('led2lead_vision_cta')}
// // //                 className="cursor-pointer group mt-7 inline-flex items-center gap-2 rounded-full bg-[#1D4ED8] px-6 py-3.5 text-xs font-semibold uppercase tracking-wider text-white shadow-lg shadow-[#1D4ED8]/30 transition-all hover:bg-[#2563EB] active:scale-[0.98]"
// // //               >
// // //                 Secure Your Dec 18 Seat
// // //                 <ArrowUpRight className="size-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
// // //               </button>
// // //             </div>

// // //             <div className="relative overflow-hidden rounded-3xl border border-white/10 bg-white/4 p-7 shadow-2xl backdrop-blur-2xl sm:p-9 lg:col-span-7">
// // //               <div className="pointer-events-none absolute -right-16 -top-16 size-48 rounded-full bg-[#1D4ED8]/25 blur-3xl" />

// // //               <div className="relative z-10 grid items-center gap-8 sm:grid-cols-2">
// // //                 <div>
// // //                   <div className="flex items-center gap-2.5">
// // //                     <div className="grid size-10 place-items-center rounded-xl bg-[#1D4ED8] text-white shadow-sm">
// // //                       <Crown className="size-5" />
// // //                     </div>
// // //                     <span className="text-[11px] font-semibold uppercase tracking-widest text-[#93C5FD]">
// // //                       The Leadership Room
// // //                     </span>
// // //                   </div>
// // //                   <h3 className="mt-6 text-2xl font-semibold leading-snug">
// // //                     Built for aspiring<br />
// // //                     <span className="font-normal italic text-[#60A5FA]">&amp; active leaders.</span>
// // //                   </h3>
// // //                 </div>

// // //                 <div className="flex flex-col gap-3">
// // //                   <div className="flex items-center gap-3 rounded-2xl border border-white/10 bg-white/5 px-4 py-3 text-xs text-white transition-colors hover:bg-white/10">
// // //                     <Target className="size-4 shrink-0 text-[#60A5FA]" />
// // //                     <span className="font-medium">Decision-Making Under Pressure</span>
// // //                   </div>
// // //                   <div className="flex items-center gap-3 rounded-2xl border border-white/10 bg-white/5 px-4 py-3 text-xs text-white transition-colors hover:bg-white/10">
// // //                     <Shield className="size-4 shrink-0 text-[#60A5FA]" />
// // //                     <span className="font-medium">Character &amp; Team Accountability</span>
// // //                   </div>
// // //                   <div className="flex items-center gap-3 rounded-2xl border border-white/10 bg-white/5 px-4 py-3 text-xs text-white transition-colors hover:bg-white/10">
// // //                     <Users className="size-4 shrink-0 text-[#60A5FA]" />
// // //                     <span className="font-medium">Peer Access &amp; Mentorship</span>
// // //                   </div>
// // //                 </div>
// // //               </div>

// // //               <div className="mt-8 flex items-center justify-between border-t border-white/10 pt-4 text-[10px] uppercase tracking-widest text-white/45">
// // //                 <span>Think · Execute · Elevate</span>
// // //                 <span>DEC 18 · LAGOS</span>
// // //               </div>
// // //             </div>
// // //           </div>
// // //         </div>
// // //       </section>

// // //       {/* Three Pillars Section */}
// // //       <section id="pillars" className="mx-auto max-w-7xl px-6 py-20 lg:px-12 lg:py-28">
// // //         <div className="max-w-2xl">
// // //           <span className="text-xs font-semibold uppercase tracking-widest text-[#1D4ED8]">
// // //             Core Foundations
// // //           </span>
// // //           <h2 className="mt-2.5 text-3xl font-bold tracking-tight text-[#0F294A] sm:text-4xl">
// // //             Three pillars for people stepping up to lead.
// // //           </h2>
// // //         </div>

// // //         <div className="mt-12 grid gap-6 md:grid-cols-3">
// // //           {PILLARS.map((pillar) => (
// // //             <div
// // //               key={pillar.step}
// // //               className="group rounded-3xl border border-[#0F294A]/10 bg-white p-8 shadow-xs transition-all duration-300 hover:-translate-y-1 hover:border-[#1D4ED8]/40 hover:shadow-xl hover:shadow-[#1D4ED8]/5"
// // //             >
// // //               <div className="flex items-center justify-between">
// // //                 <span className="text-xs font-bold tracking-widest text-[#1D4ED8]">
// // //                   {pillar.step}
// // //                 </span>
// // //                 <span className="rounded-full bg-[#EFF6FF] px-3 py-1 text-[10px] font-semibold uppercase tracking-wider text-[#1D4ED8]">
// // //                   {pillar.subtitle}
// // //                 </span>
// // //               </div>
// // //               <h3 className="mt-6 text-xl font-bold text-[#0F294A]">{pillar.title}</h3>
// // //               <p className="mt-3 text-xs leading-relaxed text-[#475569] sm:text-sm">
// // //                 {pillar.desc}
// // //               </p>
// // //             </div>
// // //           ))}
// // //         </div>
// // //       </section>

// // //       {/* December 18 Experience Flow */}
// // //       <section id="experience" className="border-y border-[#0F294A]/10 bg-white px-6 py-20 lg:px-12 lg:py-24">
// // //         <div className="mx-auto max-w-7xl">
// // //           <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
// // //             <div>
// // //               <span className="text-xs font-semibold uppercase tracking-widest text-[#1D4ED8]">
// // //                 December 18 · Gathering Flow
// // //               </span>
// // //               <h2 className="mt-2 text-3xl font-bold tracking-tight text-[#0F294A] sm:text-4xl">
// // //                 What happens inside the room.
// // //               </h2>
// // //             </div>

// // //             <button
// // //               type="button"
// // //               onClick={() => openModal('led2lead_schedule_cta')}
// // //               className="cursor-pointer inline-flex items-center gap-2 self-start rounded-full border border-[#1D4ED8]/25 bg-[#EFF6FF] px-5 py-3 text-xs font-semibold uppercase tracking-wider text-[#1D4ED8] transition-all hover:bg-[#1D4ED8] hover:text-white active:scale-[0.98] md:self-auto"
// // //             >
// // //               RSVP for Dec 18 <ArrowUpRight className="size-3.5" />
// // //             </button>
// // //           </div>

// // //           <div className="mt-10 grid gap-6 md:grid-cols-3">
// // //             {EXPERIENCE_BLOCKS.map((block) => (
// // //               <div
// // //                 key={block.tag}
// // //                 className="rounded-3xl border border-[#0F294A]/10 bg-[#F8FAFC] p-7"
// // //               >
// // //                 <span className="text-[11px] font-bold uppercase tracking-widest text-[#1D4ED8]">
// // //                   {block.tag}
// // //                 </span>
// // //                 <h3 className="mt-3 text-lg font-bold text-[#0F294A]">{block.title}</h3>
// // //                 <p className="mt-2 text-xs leading-relaxed text-[#475569]">{block.desc}</p>
// // //               </div>
// // //             ))}
// // //           </div>
// // //         </div>
// // //       </section>

// // //       {/* Bottom Conversion Banner */}
// // //       <section className="mx-auto max-w-7xl px-6 py-20 lg:px-12">
// // //         <div className="relative overflow-hidden rounded-3xl bg-linear-to-br from-[#0F294A] via-[#0B2244] to-[#1D4ED8] p-8 text-white shadow-2xl sm:p-12 lg:p-16">
// // //           <div className="relative z-10 flex flex-col justify-between gap-8 lg:flex-row lg:items-center">
// // //             <div className="max-w-2xl">
// // //               <span className="text-xs font-semibold uppercase tracking-widest text-[#93C5FD]">
// // //                 Limited Room Capacity · Lagos
// // //               </span>
// // //               <h2 className="mt-3 text-3xl font-bold leading-tight sm:text-4xl">
// // //                 Ready to step into the room on December 18?
// // //               </h2>
// // //               <p className="mt-3 text-xs leading-relaxed text-white/80 sm:text-sm">
// // //                 Register through the quick onboarding modal to log your pass and join the official Led2Lead WhatsApp community.
// // //               </p>
// // //             </div>

// // //             <button
// // //               type="button"
// // //               onClick={() => openModal('led2lead_bottom_cta')}
// // //               className="cursor-pointer inline-flex h-13 shrink-0 items-center justify-center gap-2 rounded-full bg-white px-8 text-xs font-bold uppercase tracking-wider text-[#0F294A] shadow-lg transition-all hover:bg-[#EFF6FF] active:scale-[0.98]"
// // //             >
// // //               Claim Free Pass Now <ArrowUpRight className="size-4" />
// // //             </button>
// // //           </div>
// // //         </div>
// // //       </section>

// // //       {/* Footer */}
// // //       <footer className="border-t border-[#0F294A]/10 bg-white px-6 py-10 lg:px-12">
// // //         <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-4 sm:flex-row">
// // //           <div className="flex items-center gap-2.5">
// // //             <span className="grid size-7 place-items-center rounded-lg bg-[#0F294A] text-[10px] font-bold text-white">
// // //               L2L
// // //             </span>
// // //             <p className="text-sm font-bold text-[#0F294A]">
// // //               Led2Lead <span className="font-normal text-[#1D4ED8]">· Aro Victor</span>
// // //             </p>
// // //           </div>

// // //           <div className="flex items-center gap-6 text-xs text-[#64748B]">
// // //             <a href="/" className="cursor-pointer transition-colors hover:text-[#0F294A]">
// // //               Main Site
// // //             </a>
// // //             <button
// // //               type="button"
// // //               onClick={() => openModal('led2lead_footer')}
// // //               className="cursor-pointer font-semibold text-[#1D4ED8] hover:underline"
// // //             >
// // //               Register →
// // //             </button>
// // //           </div>
// // //         </div>
// // //       </footer>

// // //       <Led2LeadModal
// // //         isOpen={modalOpen}
// // //         onClose={() => setModalOpen(false)}
// // //         source={modalSource}
// // //       />
// // //     </div>
// // //   )
// // // }

// // // // 'use client'

// // // // import React, { useEffect, useState } from 'react'
// // // // import {
// // // //   ArrowUpRight,
// // // //   Calendar,
// // // //   Check,
// // // //   Compass,
// // // //   Loader2,
// // // //   MapPin,
// // // //   Menu,
// // // //   MessageCircle,
// // // //   Sparkles,
// // // //   Users,
// // // //   X,
// // // // } from 'lucide-react'

// // // // const LED2LEAD_WHATSAPP_GROUP = 'https://chat.whatsapp.com/Ew8jcCAJQlN97ycW1b0UHn'

// // // // const TRACKS = [
// // // //   {
// // // //     num: '01',
// // // //     title: 'For Aspiring Leaders',
// // // //     desc: 'Build clarity, discipline, and confidence before the title arrives—so you are ready when responsibility calls.',
// // // //   },
// // // //   {
// // // //     num: '02',
// // // //     title: 'For Active Builders & Leads',
// // // //     desc: 'Sharpen how you align teams, make decisions under pressure, and lead people without burning out.',
// // // //   },
// // // //   {
// // // //     num: '03',
// // // //     title: 'For Lagos Changemakers',
// // // //     desc: 'Step into an intentional blue-and-white room on December 18 built around real conversations and post-event momentum.',
// // // //   },
// // // // ]

// // // // interface Led2LeadModalProps {
// // // //   isOpen: boolean
// // // //   onClose: () => void
// // // //   source: string
// // // // }

// // // // function Led2LeadModal({ isOpen, onClose, source }: Led2LeadModalProps) {
// // // //   const [fullName, setFullName] = useState('')
// // // //   const [phone, setPhone] = useState('')
// // // //   const [email, setEmail] = useState('')
// // // //   const [brandOrHandle, setBrandOrHandle] = useState('')
// // // //   const [status, setStatus] = useState<'idle' | 'loading' | 'success'>('idle')

// // // //   useEffect(() => {
// // // //     if (!isOpen) return

// // // //     function onKeyDown(e: KeyboardEvent) {
// // // //       if (e.key === 'Escape') {
// // // //         setStatus('idle')
// // // //         onClose()
// // // //       }
// // // //     }

// // // //     window.addEventListener('keydown', onKeyDown)
// // // //     return () => window.removeEventListener('keydown', onKeyDown)
// // // //   }, [isOpen, onClose])

// // // //   function handleClose() {
// // // //     setStatus('idle')
// // // //     onClose()
// // // //   }

// // // //   async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
// // // //     e.preventDefault()
// // // //     setStatus('loading')

// // // //     const googleScriptUrl = process.env.NEXT_PUBLIC_GOOGLE_SCRIPT_URL || ''
// // // //     const payload = {
// // // //       tier: 'open',
// // // //       movement: 'led2lead',
// // // //       eventDate: '2026-12-18',
// // // //       source,
// // // //       fullName,
// // // //       email,
// // // //       phone,
// // // //       brandOrHandle,
// // // //       submittedAt: new Date().toISOString(),
// // // //     }

// // // //     try {
// // // //       if (googleScriptUrl) {
// // // //         await fetch(googleScriptUrl, {
// // // //           method: 'POST',
// // // //           headers: { 'Content-Type': 'text/plain;charset=utf-8' },
// // // //           body: JSON.stringify(payload),
// // // //         })
// // // //       }
// // // //       setFullName('')
// // // //       setPhone('')
// // // //       setEmail('')
// // // //       setBrandOrHandle('')
// // // //       setStatus('success')
// // // //     } catch {
// // // //       setStatus('success')
// // // //     }
// // // //   }

// // // //   if (!isOpen) return null

// // // //   return (
// // // //     <div
// // // //       role="dialog"
// // // //       aria-modal="true"
// // // //       aria-labelledby="led2lead-modal-heading"
// // // //       onClick={handleClose}
// // // //       className="fixed inset-0 z-50 flex items-center justify-center bg-[#0B1F3A]/65 p-4 backdrop-blur-md"
// // // //     >
// // // //       <div
// // // //         onClick={(e) => e.stopPropagation()}
// // // //         className="relative max-h-[90vh] w-full max-w-lg overflow-y-auto rounded-3xl border border-[#1D4ED8]/15 bg-white p-6 text-[#0F172A] shadow-2xl sm:p-8"
// // // //       >
// // // //         <div className="mb-5 flex items-center justify-between border-b border-[#0F294A]/10 pb-3.5">
// // // //           <span className="inline-flex items-center gap-1.5 rounded-full bg-[#EFF6FF] px-3 py-1 text-[10px] font-semibold uppercase tracking-widest text-[#1D4ED8]">
// // // //             <Compass className="size-3.5" />
// // // //             <span>Led2Lead · Dec 18, Lagos</span>
// // // //           </span>

// // // //           <button
// // // //             type="button"
// // // //             onClick={handleClose}
// // // //             aria-label="Close modal"
// // // //             className="cursor-pointer rounded-full border border-[#0F294A]/15 p-2 text-[#475569] transition-colors hover:bg-[#EFF6FF] hover:text-[#0F294A] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1D4ED8]"
// // // //           >
// // // //             <X className="size-4" />
// // // //           </button>
// // // //         </div>

// // // //         {status === 'success' ? (
// // // //           <div className="flex flex-col items-center py-6 text-center">
// // // //             <div className="mb-4 flex size-12 items-center justify-center rounded-full bg-[#1D4ED8] text-white shadow-md shadow-[#1D4ED8]/25">
// // // //               <Check className="size-6" />
// // // //             </div>
// // // //             <h3 className="text-xl font-bold text-[#0F294A] sm:text-2xl">
// // // //               You&apos;re On the Led2Lead List
// // // //             </h3>
// // // //             <p className="mt-2 max-w-sm text-xs leading-relaxed text-[#475569]">
// // // //               Your registration is logged. Join the Led2Lead WhatsApp group below for event updates and community access:
// // // //             </p>
// // // //             <a
// // // //               href={LED2LEAD_WHATSAPP_GROUP}
// // // //               target="_blank"
// // // //               rel="noopener noreferrer"
// // // //               className="mt-6 flex w-full cursor-pointer items-center justify-center gap-2 rounded-full bg-[#1D4ED8] px-5 py-3.5 text-xs font-semibold uppercase tracking-wider text-white shadow-md shadow-[#1D4ED8]/20 transition-all hover:bg-[#1E40AF] active:scale-[0.98]"
// // // //             >
// // // //               <MessageCircle className="size-4" />
// // // //               <span>Join Led2Lead WhatsApp Group</span>
// // // //               <ArrowUpRight className="size-4" />
// // // //             </a>
// // // //           </div>
// // // //         ) : (
// // // //           <div>
// // // //             <h3
// // // //               id="led2lead-modal-heading"
// // // //               className="text-2xl font-bold tracking-tight text-[#0F294A]"
// // // //             >
// // // //               Reserve Your Led2Lead Spot
// // // //             </h3>
// // // //             <p className="mt-1.5 text-xs leading-relaxed text-[#475569] sm:text-sm">
// // // //               For leaders, aspiring leaders, and builders joining us in Lagos on December 18.
// // // //             </p>

// // // //             <form onSubmit={handleSubmit} className="mt-5 flex flex-col gap-3.5">
// // // //               <div>
// // // //                 <label
// // // //                   htmlFor="modal-fullName"
// // // //                   className="mb-1 block text-[11px] font-semibold uppercase tracking-wider text-[#0F294A]"
// // // //                 >
// // // //                   Full Name *
// // // //                 </label>
// // // //                 <input
// // // //                   id="modal-fullName"
// // // //                   type="text"
// // // //                   required
// // // //                   value={fullName}
// // // //                   onChange={(e) => setFullName(e.target.value)}
// // // //                   placeholder="Your full name"
// // // //                   className="w-full rounded-xl border border-[#0F294A]/20 bg-[#F8FAFC] px-3.5 py-2.5 text-sm text-[#0F172A] transition-colors focus:border-[#1D4ED8] focus:bg-white focus:outline-none focus-visible:ring-2 focus-visible:ring-[#1D4ED8]/30"
// // // //                 />
// // // //               </div>

// // // //               <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
// // // //                 <div>
// // // //                   <label
// // // //                     htmlFor="modal-phone"
// // // //                     className="mb-1 block text-[11px] font-semibold uppercase tracking-wider text-[#0F294A]"
// // // //                   >
// // // //                     WhatsApp Phone *
// // // //                   </label>
// // // //                   <input
// // // //                     id="modal-phone"
// // // //                     type="tel"
// // // //                     required
// // // //                     value={phone}
// // // //                     onChange={(e) => setPhone(e.target.value)}
// // // //                     placeholder="+234..."
// // // //                     className="w-full rounded-xl border border-[#0F294A]/20 bg-[#F8FAFC] px-3.5 py-2.5 text-sm text-[#0F172A] transition-colors focus:border-[#1D4ED8] focus:bg-white focus:outline-none focus-visible:ring-2 focus-visible:ring-[#1D4ED8]/30"
// // // //                   />
// // // //                 </div>

// // // //                 <div>
// // // //                   <label
// // // //                     htmlFor="modal-email"
// // // //                     className="mb-1 block text-[11px] font-semibold uppercase tracking-wider text-[#0F294A]"
// // // //                   >
// // // //                     Email Address *
// // // //                   </label>
// // // //                   <input
// // // //                     id="modal-email"
// // // //                     type="email"
// // // //                     required
// // // //                     value={email}
// // // //                     onChange={(e) => setEmail(e.target.value)}
// // // //                     placeholder="you@example.com"
// // // //                     className="w-full rounded-xl border border-[#0F294A]/20 bg-[#F8FAFC] px-3.5 py-2.5 text-sm text-[#0F172A] transition-colors focus:border-[#1D4ED8] focus:bg-white focus:outline-none focus-visible:ring-2 focus-visible:ring-[#1D4ED8]/30"
// // // //                   />
// // // //                 </div>
// // // //               </div>

// // // //               <div>
// // // //                 <label
// // // //                   htmlFor="modal-role"
// // // //                   className="mb-1 block text-[11px] font-semibold uppercase tracking-wider text-[#0F294A]"
// // // //                 >
// // // //                   Brand / Company / Role (Optional)
// // // //                 </label>
// // // //                 <input
// // // //                   id="modal-role"
// // // //                   type="text"
// // // //                   value={brandOrHandle}
// // // //                   onChange={(e) => setBrandOrHandle(e.target.value)}
// // // //                   placeholder="e.g. Aspiring leader, Founder, Team lead"
// // // //                   className="w-full rounded-xl border border-[#0F294A]/20 bg-[#F8FAFC] px-3.5 py-2.5 text-sm text-[#0F172A] transition-colors focus:border-[#1D4ED8] focus:bg-white focus:outline-none focus-visible:ring-2 focus-visible:ring-[#1D4ED8]/30"
// // // //                 />
// // // //               </div>

// // // //               <button
// // // //                 type="submit"
// // // //                 disabled={status === 'loading'}
// // // //                 className="mt-2 flex w-full cursor-pointer items-center justify-center gap-2 rounded-full bg-[#1D4ED8] px-5 py-3.5 text-xs font-semibold uppercase tracking-wider text-white shadow-md shadow-[#1D4ED8]/20 transition-all hover:bg-[#1E40AF] active:scale-[0.98] disabled:cursor-not-allowed disabled:opacity-70"
// // // //               >
// // // //                 {status === 'loading' ? (
// // // //                   <>
// // // //                     <Loader2 className="size-4 animate-spin" />
// // // //                     <span>Saving Spot...</span>
// // // //                   </>
// // // //                 ) : (
// // // //                   <>
// // // //                     <span>Claim Led2Lead Pass</span>
// // // //                     <ArrowUpRight className="size-4" />
// // // //                   </>
// // // //                 )}
// // // //               </button>
// // // //             </form>
// // // //           </div>
// // // //         )}
// // // //       </div>
// // // //     </div>
// // // //   )
// // // // }

// // // // export default function Led2LeadStandalonePage() {
// // // //   const [menuOpen, setMenuOpen] = useState(false)
// // // //   const [modalOpen, setModalOpen] = useState(false)
// // // //   const [modalSource, setModalSource] = useState('led2lead_hero')

// // // //   function openOnboarding(source: string) {
// // // //     setModalSource(source)
// // // //     setModalOpen(true)
// // // //   }

// // // //   return (
// // // //     <div className="min-h-screen bg-[#F8FAFC] text-[#0F172A] selection:bg-[#1D4ED8] selection:text-white">
// // // //       {/* Blue & White Navigation Header */}
// // // //       <header className="sticky top-0 z-40 w-full border-b border-[#0F294A]/10 bg-white/85 backdrop-blur-xl">
// // // //         <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4 lg:px-12">
// // // //           <a
// // // //             href="#top"
// // // //             className="cursor-pointer flex items-center gap-2.5 text-lg font-bold tracking-tight text-[#0F294A]"
// // // //           >
// // // //             <span className="grid size-8 place-items-center rounded-lg bg-[#1D4ED8] text-xs font-bold text-white shadow-sm">
// // // //               L2L
// // // //             </span>
// // // //             <span>Led2Lead</span>
// // // //           </a>

// // // //           <nav className="hidden items-center gap-8 text-sm font-medium text-[#334155] md:flex">
// // // //             <a href="#about" className="cursor-pointer transition-colors hover:text-[#1D4ED8]">
// // // //               About
// // // //             </a>
// // // //             <a href="#tracks" className="cursor-pointer transition-colors hover:text-[#1D4ED8]">
// // // //               Who It&apos;s For
// // // //             </a>
// // // //             <button
// // // //               type="button"
// // // //               onClick={() => openOnboarding('led2lead_nav')}
// // // //               className="cursor-pointer inline-flex items-center gap-1.5 rounded-full bg-[#1D4ED8] px-5 py-2.5 text-xs font-semibold uppercase tracking-wider text-white shadow-sm shadow-[#1D4ED8]/20 transition-all hover:bg-[#1E40AF] active:scale-[0.98]"
// // // //             >
// // // //               Join Led2Lead <ArrowUpRight className="size-3.5" />
// // // //             </button>
// // // //           </nav>

// // // //           <button
// // // //             type="button"
// // // //             aria-label="Toggle menu"
// // // //             onClick={() => setMenuOpen(!menuOpen)}
// // // //             className="cursor-pointer rounded-full border border-[#0F294A]/15 p-2 text-[#0F294A] md:hidden"
// // // //           >
// // // //             {menuOpen ? <X className="size-5" /> : <Menu className="size-5" />}
// // // //           </button>
// // // //         </div>

// // // //         {menuOpen && (
// // // //           <div className="flex flex-col gap-4 border-b border-[#0F294A]/10 bg-white px-6 py-5 text-sm font-medium text-[#0F294A] md:hidden">
// // // //             <a href="#about" onClick={() => setMenuOpen(false)} className="cursor-pointer hover:text-[#1D4ED8]">
// // // //               About
// // // //             </a>
// // // //             <a href="#tracks" onClick={() => setMenuOpen(false)} className="cursor-pointer hover:text-[#1D4ED8]">
// // // //               Who It&apos;s For
// // // //             </a>
// // // //             <button
// // // //               type="button"
// // // //               onClick={() => {
// // // //                 setMenuOpen(false)
// // // //                 openOnboarding('led2lead_mobile_nav')
// // // //               }}
// // // //               className="cursor-pointer rounded-full bg-[#1D4ED8] px-5 py-3 text-xs font-semibold uppercase tracking-wider text-white"
// // // //             >
// // // //               Join Led2Lead
// // // //             </button>
// // // //           </div>
// // // //         )}
// // // //       </header>

// // // //       {/* Hero Section */}
// // // //       <section
// // // //         id="top"
// // // //         className="mx-auto grid max-w-7xl gap-10 px-6 pb-16 pt-10 lg:grid-cols-12 lg:items-center lg:px-12 lg:py-20"
// // // //       >
// // // //         <div className="lg:col-span-7">
// // // //           <div className="inline-flex flex-wrap items-center gap-2 rounded-full border border-[#1D4ED8]/20 bg-[#EFF6FF] px-3.5 py-1.5 text-[11px] font-semibold uppercase tracking-wider text-[#1D4ED8]">
// // // //             <Calendar className="size-3.5" />
// // // //             <span>December 18 · Lagos</span>
// // // //             <span className="text-[#1D4ED8]/40">•</span>
// // // //             <MapPin className="size-3.5" />
// // // //             <span>Leadership Gathering</span>
// // // //           </div>

// // // //           <h1 className="mt-5 text-4xl font-bold leading-[1.1] tracking-tight text-[#0F294A] sm:text-5xl lg:text-[3.85rem]">
// // // //             A Movement for <span className="text-[#1D4ED8]">Leaders &amp; Aspiring Leaders.</span>
// // // //           </h1>

// // // //           <p className="mt-5 max-w-xl text-sm leading-relaxed text-[#475569] sm:text-base">
// // // //             Led2Lead brings together emerging leaders, aspiring founders, and growth-minded builders in Lagos on December 18—focused on real leadership standards, practical execution, and rooms that outlast the day.
// // // //           </p>

// // // //           <div className="mt-7 flex flex-col gap-3 sm:flex-row sm:items-center">
// // // //             <button
// // // //               type="button"
// // // //               onClick={() => openOnboarding('led2lead_hero_cta')}
// // // //               className="cursor-pointer inline-flex h-12 items-center justify-center gap-2 rounded-full bg-[#1D4ED8] px-7 text-xs font-semibold uppercase tracking-wider text-white shadow-md shadow-[#1D4ED8]/20 transition-all hover:bg-[#1E40AF] active:scale-[0.98]"
// // // //             >
// // // //               Register via Modal <ArrowUpRight className="size-4" />
// // // //             </button>

// // // //             <a
// // // //               href="#tracks"
// // // //               className="cursor-pointer inline-flex h-12 items-center justify-center rounded-full border border-[#0F294A]/20 bg-white px-7 text-xs font-semibold uppercase tracking-wider text-[#0F172A] transition-all hover:bg-[#EFF6FF] active:scale-[0.98]"
// // // //             >
// // // //               See Who It&apos;s For
// // // //             </a>
// // // //           </div>
// // // //         </div>

// // // //         <div className="lg:col-span-5">
// // // //           <div className="relative overflow-hidden rounded-3xl border border-[#1D4ED8]/20 bg-[#0F294A] text-white shadow-xl">
// // // //             <div className="relative h-95 w-full overflow-hidden">
// // // //               <img
// // // //                 src="https://images.unsplash.com/photo-1522071820081-009f0129c71c?q=80&w=1000&auto=format&fit=crop"
// // // //                 alt="Led2Lead leadership room"
// // // //                 className="h-full w-full object-cover opacity-80 transition-transform duration-700 hover:scale-105"
// // // //               />
// // // //               <div className="absolute inset-0 bg-linear-to-t from-[#0F294A] via-[#0F294A]/35 to-transparent" />
// // // //             </div>

// // // //             <div className="absolute inset-x-4 bottom-4 rounded-2xl border border-white/20 bg-[#0F294A]/85 p-5 backdrop-blur-xl">
// // // //               <div className="flex items-center justify-between text-[11px] font-semibold uppercase tracking-widest text-[#93C5FD]">
// // // //                 <span>Led2Lead · Dec 18</span>
// // // //                 <Sparkles className="size-3.5 text-[#60A5FA]" />
// // // //               </div>
// // // //               <p className="mt-2 text-xs leading-relaxed text-white/90">
// // // //                 Built for aspiring leaders and active builders ready to take ownership and connect with serious peers.
// // // //               </p>
// // // //             </div>
// // // //           </div>
// // // //         </div>
// // // //       </section>

// // // //       {/* About / Context Section */}
// // // //       <section id="about" className="border-y border-[#0F294A]/10 bg-white px-6 py-14 lg:px-12">
// // // //         <div className="mx-auto flex max-w-7xl flex-col justify-between gap-6 lg:flex-row lg:items-center">
// // // //           <div className="max-w-2xl">
// // // //             <p className="text-xs font-semibold uppercase tracking-widest text-[#1D4ED8]">
// // // //               December 18 · Standalone Hub
// // // //             </p>
// // // //             <h2 className="mt-2 text-2xl font-bold text-[#0F294A] sm:text-3xl">
// // // //               Clear focus now. Room to evolve after December 18.
// // // //             </h2>
// // // //             <p className="mt-2.5 text-xs leading-relaxed text-[#475569] sm:text-sm">
// // // //               This dedicated subdomain gives Led2Lead its own space for leaders and aspiring leaders—while keeping registration fast through the modal and cleanly connected to your spreadsheet and WhatsApp group.
// // // //             </p>
// // // //           </div>

// // // //           <button
// // // //             type="button"
// // // //             onClick={() => openOnboarding('led2lead_about_cta')}
// // // //             className="cursor-pointer inline-flex shrink-0 items-center justify-center gap-2 rounded-full border border-[#1D4ED8]/30 bg-[#EFF6FF] px-6 py-3.5 text-xs font-semibold uppercase tracking-wider text-[#1D4ED8] transition-all hover:bg-[#1D4ED8] hover:text-white active:scale-[0.98]"
// // // //           >
// // // //             <Users className="size-4" />
// // // //             <span>Open Quick Registration</span>
// // // //           </button>
// // // //         </div>
// // // //       </section>

// // // //       {/* Who It's For */}
// // // //       <section id="tracks" className="mx-auto max-w-7xl px-6 py-16 lg:px-12 lg:py-20">
// // // //         <p className="text-xs font-semibold uppercase tracking-widest text-[#1D4ED8]">Who This Is For</p>
// // // //         <h2 className="mt-2 text-2xl font-bold text-[#0F294A] sm:text-3xl">
// // // //           Designed for people stepping into leadership.
// // // //         </h2>

// // // //         <div className="mt-8 grid gap-6 md:grid-cols-3">
// // // //           {TRACKS.map((track) => (
// // // //             <div
// // // //               key={track.num}
// // // //               className="rounded-3xl border border-[#0F294A]/10 bg-white p-6 shadow-sm transition-all hover:border-[#1D4ED8]/35"
// // // //             >
// // // //               <span className="text-xs font-bold tracking-widest text-[#1D4ED8]">{track.num}</span>
// // // //               <h3 className="mt-3 text-lg font-bold text-[#0F294A]">{track.title}</h3>
// // // //               <p className="mt-2 text-xs leading-relaxed text-[#475569]">{track.desc}</p>
// // // //             </div>
// // // //           ))}
// // // //         </div>
// // // //       </section>

// // // //       {/* Footer */}
// // // //       <footer className="border-t border-[#0F294A]/10 bg-white px-6 py-8 lg:px-12">
// // // //         <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-4 sm:flex-row">
// // // //           <p className="text-sm font-bold text-[#0F294A]">
// // // //             Led2Lead <span className="font-normal text-[#1D4ED8]">· Lagos · Dec 18</span>
// // // //           </p>
// // // //           <button
// // // //             type="button"
// // // //             onClick={() => openOnboarding('led2lead_footer')}
// // // //             className="cursor-pointer text-xs font-semibold uppercase tracking-wider text-[#1D4ED8] hover:underline"
// // // //           >
// // // //             Open Registration Modal →
// // // //           </button>
// // // //         </div>
// // // //       </footer>

// // // //       <Led2LeadModal
// // // //         isOpen={modalOpen}
// // // //         onClose={() => setModalOpen(false)}
// // // //         source={modalSource}
// // // //       />
// // // //     </div>
// // // //   )
// // // // }

// // // // // 'use client'

// // // // // import React, { useState } from 'react'
// // // // // import Link from 'next/link'
// // // // // import { ArrowLeft, ArrowUpRight, Check, Crown, Loader2, MessageCircle } from 'lucide-react'

// // // // // export default function Led2LeadPage() {
// // // // //   const [fullName, setFullName] = useState('')
// // // // //   const [phone, setPhone] = useState('')
// // // // //   const [email, setEmail] = useState('')
// // // // //   const [brandOrHandle, setBrandOrHandle] = useState('')
// // // // //   const [status, setStatus] = useState<'idle' | 'loading' | 'success'>('idle')

// // // // //   const CONFIG = {
// // // // //     openGroup: 'https://chat.whatsapp.com/Ew8jcCAJQlN97ycW1b0UHn',
// // // // //   }

// // // // //   const handleSubmit = async (e: React.FormEvent) => {
// // // // //     e.preventDefault()
// // // // //     setStatus('loading')

// // // // //     const GOOGLE_SCRIPT_URL = process.env.NEXT_PUBLIC_GOOGLE_SCRIPT_URL || ''
// // // // //     const payload = {
// // // // //       tier: 'open',
// // // // //       fullName,
// // // // //       email,
// // // // //       phone,
// // // // //       brandOrHandle,
// // // // //     }

// // // // //     try {
// // // // //       if (GOOGLE_SCRIPT_URL) {
// // // // //         await fetch(GOOGLE_SCRIPT_URL, {
// // // // //           method: 'POST',
// // // // //           headers: { 'Content-Type': 'text/plain;charset=utf-8' },
// // // // //           body: JSON.stringify(payload),
// // // // //         })
// // // // //       }
// // // // //       setStatus('success')
// // // // //     } catch {
// // // // //       setStatus('success')
// // // // //     }
// // // // //   }

// // // // //   return (
// // // // //     <main className="min-h-screen bg-[#FAF7F2] text-[#250a06] font-poppins py-10 px-4 sm:px-6 flex items-center justify-center">
// // // // //       <div className="w-full max-w-lg bg-white border border-[#250a06]/15 rounded-2xl sm:rounded-3xl p-5 sm:p-8 shadow-xl">
        
// // // // //         <div className="flex items-center justify-between mb-4 pb-3 border-b border-[#250a06]/10">
// // // // //           <Link href="/" className="inline-flex items-center gap-1.5 text-xs text-[#6B564E] hover:text-[#250a06]">
// // // // //             <ArrowLeft className="size-3.5" />
// // // // //             <span>Back to main site</span>
// // // // //           </Link>
// // // // //           <span className="font-mono text-[10px] uppercase tracking-widest text-[#580e03] font-bold">
// // // // //             DAY 03 FREE RSVP
// // // // //           </span>
// // // // //         </div>

// // // // //         {status === 'success' ? (
// // // // //           <div className="py-6 text-center flex flex-col items-center">
// // // // //             <div className="h-12 w-12 rounded-full bg-[#250a06] text-[#f0ab60] flex items-center justify-center mb-3 shadow-md">
// // // // //               <Check className="size-6 text-[#f0ab60]" />
// // // // //             </div>
// // // // //             <h2 className="text-xl sm:text-2xl font-black text-[#250a06] uppercase mb-1">
// // // // //               You&apos;re On the Day 3 List!
// // // // //             </h2>
// // // // //             <p className="text-xs text-[#6B564E] max-w-sm mb-5 leading-relaxed font-sans">
// // // // //               Details logged and sent to <strong>{email}</strong>. Join the official Day 3 broadcast group below:
// // // // //             </p>
// // // // //             <a
// // // // //               href={CONFIG.openGroup}
// // // // //               target="_blank"
// // // // //               rel="noopener noreferrer"
// // // // //               className="w-full py-3.5 px-4 rounded-xl bg-[#25D366] hover:bg-[#1EBE5D] text-white font-bold text-xs uppercase tracking-wider transition-all flex items-center justify-center gap-2 shadow-md cursor-pointer"
// // // // //             >
// // // // //               <MessageCircle className="size-4" />
// // // // //               <span>Join Day 3 WhatsApp Group</span>
// // // // //               <ArrowUpRight className="size-4" />
// // // // //             </a>
// // // // //           </div>
// // // // //         ) : (
// // // // //           <div>
// // // // //             <div className="mb-4 text-center md:text-left">
// // // // //               <div className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-[#FAF7F2] border border-[#250a06]/15 text-[#580e03] text-[8px] md:text-[10px] font-mono font-bold uppercase mb-1.5">
// // // // //                 <Crown className="size-3 text-[#f0ab60]" />
// // // // //                 <span>OPEN LEADERSHIP CONFERENCE</span>
// // // // //               </div>
// // // // //               <h1 className="text-[18px] min-[425px]:text-2xl sm:text-3xl font-black tracking-tight text-[#250a06] uppercase">
// // // // //                 Led2Lead • Day 03
// // // // //               </h1>
// // // // //               <p className="text-xs text-[#6B564E] mt-1 font-sans">
// // // // //                 For aspiring founders, leaders, and operators stepping up to lead. Mainstage keynotes, live podcasts, and the grand celebration party.
// // // // //               </p>
// // // // //             </div>

// // // // //             <form onSubmit={handleSubmit} className="flex flex-col gap-3">
// // // // //               <div>
// // // // //                 <label className="text-[11px] font-mono text-[#6B564E] uppercase block mb-0.5">Full Name *</label>
// // // // //                 <input
// // // // //                   type="text"
// // // // //                   required
// // // // //                   value={fullName}
// // // // //                   onChange={(e) => setFullName(e.target.value)}
// // // // //                   placeholder="Victor Aro"
// // // // //                   className="w-full bg-[#FAF7F2] border border-[#250a06]/15 rounded-xl px-3 py-2 text-sm text-[#250a06] focus:outline-none"
// // // // //                 />
// // // // //               </div>

// // // // //               <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
// // // // //                 <div>
// // // // //                   <label className="text-[11px] font-mono text-[#6B564E] uppercase block mb-0.5">WhatsApp Phone *</label>
// // // // //                   <input
// // // // //                     type="tel"
// // // // //                     required
// // // // //                     value={phone}
// // // // //                     onChange={(e) => setPhone(e.target.value)}
// // // // //                     placeholder="+234..."
// // // // //                     className="w-full bg-[#FAF7F2] border border-[#250a06]/15 rounded-xl px-3 py-2 text-sm text-[#250a06] focus:outline-none"
// // // // //                   />
// // // // //                 </div>
// // // // //                 <div>
// // // // //                   <label className="text-[11px] font-mono text-[#6B564E] uppercase block mb-0.5">Email *</label>
// // // // //                   <input
// // // // //                     type="email"
// // // // //                     required
// // // // //                     value={email}
// // // // //                     onChange={(e) => setEmail(e.target.value)}
// // // // //                     placeholder="name@gmail.com"
// // // // //                     className="w-full bg-[#FAF7F2] border border-[#250a06]/15 rounded-xl px-3 py-2 text-sm text-[#250a06] focus:outline-none"
// // // // //                   />
// // // // //                 </div>
// // // // //               </div>

// // // // //               <div>
// // // // //                 <label className="text-[11px] font-mono text-[#6B564E] uppercase block mb-0.5">Brand / Company / Role (Optional)</label>
// // // // //                 <input
// // // // //                   type="text"
// // // // //                   value={brandOrHandle}
// // // // //                   onChange={(e) => setBrandOrHandle(e.target.value)}
// // // // //                   placeholder="e.g. Lead Developer, Founder, Creative"
// // // // //                   className="w-full bg-[#FAF7F2] border border-[#250a06]/15 rounded-xl px-3 py-2 text-sm text-[#250a06] focus:outline-none"
// // // // //                 />
// // // // //               </div>

// // // // //               <button
// // // // //                 type="submit"
// // // // //                 disabled={status === 'loading'}
// // // // //                 className="mt-2 w-full py-2.5 min-[425px]:py-3 md:py-3.5 rounded-xl bg-[#580e03] hover:bg-[#721305] text-white font-bold text-[11px] min-[425px]:text-[12px] md:text-xs uppercase tracking-wider transition-all flex items-center justify-center gap-2 cursor-pointer shadow-md"
// // // // //               >
// // // // //                 {status === 'loading' ? <Loader2 className="size-2.5 md:size-4 animate-spin" /> : <span>Claim Free Day 3 Pass</span>}
// // // // //               </button>
// // // // //             </form>
// // // // //           </div>
// // // // //         )}
// // // // //       </div>
// // // // //     </main>
// // // // //   )
// // // // // }