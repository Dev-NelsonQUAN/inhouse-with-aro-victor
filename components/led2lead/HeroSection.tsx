'use client'

import React from 'react'
import { ArrowUpRight, Sparkles } from 'lucide-react'
import { Led2LeadModalSource } from './types'

interface Led2LeadHeroSectionProps {
  onOpenModal: (source: Led2LeadModalSource) => void
}

export function Led2LeadHeroSection({ onOpenModal }: Led2LeadHeroSectionProps) {
  return (
    <section
      id="top"
      className="relative flex min-h-[calc(100vh-52px)] w-full items-center overflow-hidden bg-[#FFFFFF] px-4 py-12 font-poppins text-[#FFFFFF] sm:px-8 lg:px-12 lg:py-16"
    >
      <img
        src="/led2leadChessHero.jpeg"
        alt=""
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 h-full w-full object-cover object-right opacity-85 select-none"
      />

      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-linear-to-r from-[#251896]/92 via-[#251896]/60 to-transparent"
      />

      {/* Foreground Copy & Actions */}
      <div className="relative z-10 mx-auto w-full max-w-7xl">
        <div className="flex max-w-2xl flex-col items-center text-center lg:items-start lg:text-left">
          <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-[#FFFFFF]/25 bg-[#251896]/80 px-3.5 py-1 font-mono text-[10px] text-[#FFFFFF] md:text-xs">
            <span className="h-2 w-2 rounded-full bg-[#22D3EE]" />
            <span>LED2LEAD GLOBAL</span>
            <span className="text-[#FFFFFF]/40">•</span>
            <span className="font-bold text-[#22D3EE]">52-WEEKS MODEL</span>
          </div>

          <h1 className="mb-4 font-poppins text-4xl font-black uppercase leading-[0.94] tracking-[-0.04em] text-[#FFFFFF] min-[425px]:text-[46px] md:text-6xl lg:text-[80px]">
            Think Sharp.
            <br />
            <span className="text-[#22D3EE]">Move Bold.</span>
            <br />
            <span className="text-[#FFFFFF]">Lead Well.</span>
          </h1>

          <p
            style={{
              fontFamily:
                "var(--font-jakarta), 'Plus Jakarta Sans', sans-serif",
            }}
            className="mb-7 max-w-xl text-sm leading-relaxed text-[#FFFFFF]/90 md:text-base"
          >
            A continuous leadership movement anchored by weekly alignment
            calls, shared accountability, and practical mentorship, carrying
            the lessons from our room straight into 2027.
          </p>

          <div className="flex w-full flex-col items-stretch gap-3 sm:w-auto sm:flex-row sm:items-center">
            <button
              type="button"
              onClick={() => onOpenModal('led2lead_hero_primary')}
              className="inline-flex cursor-pointer items-center justify-center gap-2 rounded-xl bg-[#C81E3A] px-6 py-3.5 text-xs font-extrabold uppercase tracking-wider text-[#FFFFFF] transition hover:bg-[#9F1239]"
            >
              <span>Join Community</span>
              <ArrowUpRight className="size-4" />
            </button>

            <a
              href="#highlights"
              className="inline-flex cursor-pointer items-center justify-center gap-2 rounded-xl border border-[#FFFFFF]/35 bg-[#251896]/75 px-6 py-3.5 text-xs font-bold uppercase tracking-wider text-[#FFFFFF] transition hover:border-[#22D3EE] hover:text-[#22D3EE]"
            >
              <Sparkles className="size-3.5 text-[#22D3EE]" />
              <span>Recap Gallery</span>
            </a>
          </div>
        </div>
      </div>
    </section>
  )
}

// 'use client'

// import React from 'react'
// import { ArrowUpRight, Sparkles } from 'lucide-react'
// import { Led2LeadModalSource } from './types'

// interface Led2LeadHeroSectionProps {
//   onOpenModal: (source: Led2LeadModalSource) => void
// }

// export function Led2LeadHeroSection({ onOpenModal }: Led2LeadHeroSectionProps) {
//   return (
//     <section
//       id="top"
//       className="relative flex min-h-[calc(100vh-57px)] w-full items-center overflow-hidden bg-[#060B14] px-4 py-12 font-poppins text-[#FFFFFF] sm:px-8 lg:px-12 lg:py-16"
//     >
//       {/* Full-bleed Chess Background (Lowered Opacity) */}
//       <img
//         src="/led2leadChessHero.jpeg"
//         alt=""
//         aria-hidden="true"
//         className="pointer-events-none absolute inset-0 h-full w-full object-cover object-right opacity-95 select-none"
//       />

//       {/* Matte Indigo/Dark Directional Overlay */}
//       <div
//         aria-hidden="true"
//         className="pointer-events-none absolute inset-0 bg-linear-to-r from-[#060B14]/95 via-[#090E26]/80 to-[#060B14]/45"
//       />
//       <div
//         aria-hidden="true"
//         className="pointer-events-none absolute inset-0 bg-linear-to-t from-[#060B14]/90 via-transparent to-[#060B14]/40"
//       />

//       {/* Foreground Copy & Actions */}
//       <div className="relative z-10 mx-auto w-full max-w-7xl">
//         <div className="flex max-w-2xl flex-col items-center text-center lg:items-start lg:text-left">
//           <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-[#FFFFFF]/20 bg-[#060B14]/80 px-3.5 py-1 font-mono text-[10px] text-[#FFFFFF] md:text-xs">
//             <span className="h-2 w-2 rounded-full bg-[#22D3EE]" />
//             <span>LED2LEAD GLOBAL</span>
//             <span className="text-[#FFFFFF]/35">•</span>
//             <span className="font-bold text-[#22D3EE]">52-WEEKS MODEL</span>
//           </div>

//           <h1 className="mb-4 font-poppins text-4xl font-black uppercase leading-[0.94] tracking-[-0.04em] text-[#FFFFFF] min-[425px]:text-[46px] md:text-6xl lg:text-[80px]">
//             Think Sharp.
//             <br />
//             <span className="text-[#22D3EE]">Move Bold.</span>
//             <br />
//             <span className="text-[#FFFFFF]">Lead Well.</span>
//           </h1>

//           <p
//             style={{
//               fontFamily:
//                 "var(--font-jakarta), 'Plus Jakarta Sans', sans-serif",
//             }}
//             className="mb-7 max-w-xl text-sm leading-relaxed text-[#FFFFFF]/85 md:text-base"
//           >
//             A continuous leadership movement anchored by weekly alignment
//             calls, shared accountability, and practical mentorship, carrying
//             the lessons from our room straight into 2027.
//           </p>

//           <div className="flex w-full flex-col items-stretch gap-3 sm:w-auto sm:flex-row sm:items-center">
//             <button
//               type="button"
//               onClick={() => onOpenModal('led2lead_hero_primary')}
//               className="inline-flex cursor-pointer items-center justify-center gap-2 rounded-xl bg-[#C81E3A] px-6 py-3.5 text-xs font-extrabold uppercase tracking-wider text-[#FFFFFF] transition hover:bg-[#9F1239]"
//             >
//               <span>Join Community</span>
//               <ArrowUpRight className="size-4" />
//             </button>

//             <a
//               href="#highlights"
//               className="inline-flex cursor-pointer items-center justify-center gap-2 rounded-xl border border-[#FFFFFF]/25 bg-[#060B14]/75 px-6 py-3.5 text-xs font-bold uppercase tracking-wider text-[#FFFFFF] transition hover:border-[#22D3EE] hover:text-[#22D3EE]"
//             >
//               <Sparkles className="size-3.5 text-[#22D3EE]" />
//               <span>Recap Gallery</span>
//             </a>
//           </div>
//         </div>
//       </div>
//     </section>
//   )
// }

// // 'use client'

// // import React, { useEffect, useState } from 'react'
// // import {
// //   ArrowUpRight,
// //   ChevronLeft,
// //   ChevronRight,
// //   Pause,
// //   Play,
// //   Sparkles,
// // } from 'lucide-react'
// // import { Led2LeadModalSource } from './types'

// // interface Led2LeadHeroSectionProps {
// //   onOpenModal: (source: Led2LeadModalSource) => void
// // }

// // interface HighlightSlide {
// //   src: string
// //   alt: string
// //   tag: string
// //   caption: string
// // }

// // const EVENT_HIGHLIGHTS: HighlightSlide[] = [
// //   {
// //     src: '/led2lead-highlights/slide-1.jpg',
// //     alt: 'Led2Lead room opening session and audience engagement',
// //     tag: 'Recap 01',
// //     caption: 'Opening charge & room alignment',
// //   },
// //   {
// //     src: '/led2lead-highlights/slide-2.jpg',
// //     alt: 'Leadership roundtable discussion during Led2Lead',
// //     tag: 'Recap 02',
// //     caption: 'Strategy & honest floor dialogue',
// //   },
// //   {
// //     src: '/led2lead-highlights/slide-3.jpg',
// //     alt: 'Community builders networking at Led2Lead',
// //     tag: 'Recap 03',
// //     caption: 'Builders & mentors connecting',
// //   },
// //   {
// //     src: '/led2lead-highlights/slide-4.jpg',
// //     alt: 'Collaborative notes and cohort breakout moment',
// //     tag: 'Recap 04',
// //     caption: 'Cohort takeaways in motion',
// //   },
// //   {
// //     src: '/led2lead-highlights/slide-5.jpg',
// //     alt: 'Closing recap moment from the Led2Lead gathering',
// //     tag: 'Recap 05',
// //     caption: 'Carrying the momentum into 2027',
// //   },
// // ]

// // export function Led2LeadHeroSection({ onOpenModal }: Led2LeadHeroSectionProps) {
// //   const [activeIndex, setActiveIndex] = useState(0)
// //   const [isPlaying, setIsPlaying] = useState(true)
// //   const [brokenSlides, setBrokenSlides] = useState<Record<number, boolean>>({})

// //   useEffect(() => {
// //     if (!isPlaying) return
// //     const timer = window.setInterval(() => {
// //       setActiveIndex((prev) => (prev + 1) % EVENT_HIGHLIGHTS.length)
// //     }, 5500)
// //     return () => window.clearInterval(timer)
// //   }, [isPlaying])

// //   function handlePrev() {
// //     setActiveIndex((prev) =>
// //       prev === 0 ? EVENT_HIGHLIGHTS.length - 1 : prev - 1
// //     )
// //   }

// //   function handleNext() {
// //     setActiveIndex((prev) => (prev + 1) % EVENT_HIGHLIGHTS.length)
// //   }

// //   const currentSlide = EVENT_HIGHLIGHTS[activeIndex]

// //   return (
// //     <section
// //       id="top"
// //       className="relative flex min-h-[calc(100vh-57px)] w-full items-end overflow-hidden bg-[#060B14] px-4 py-12 font-poppins text-[#FFFFFF] sm:px-8 lg:px-12 lg:py-16"
// //     >
// //       {/* Base Chess Texture */}
// //       <img
// //         src="/led2leadChessHero.jpeg"
// //         alt=""
// //         aria-hidden="true"
// //         className="pointer-events-none absolute inset-0 h-full w-full object-cover object-center opacity-20 grayscale select-none"
// //       />

// //       {/* Full-Bleed Carousel Background Slides */}
// //       {EVENT_HIGHLIGHTS.map((slide, idx) => {
// //         const isActive = idx === activeIndex
// //         if (brokenSlides[idx]) return null

// //         return (
// //           <img
// //             key={slide.src}
// //             src={slide.src}
// //             alt={slide.alt}
// //             onError={() =>
// //               setBrokenSlides((prev) => ({ ...prev, [idx]: true }))
// //             }
// //             className={`pointer-events-none absolute inset-0 h-full w-full object-cover object-center transition-opacity duration-700 select-none ${
// //               isActive ? 'opacity-45' : 'opacity-0'
// //             }`}
// //           />
// //         )
// //       })}

// //       {/* Dark Matte Overlays (No Neon Glow, Clean Contrast) */}
// //       <div
// //         aria-hidden="true"
// //         className="pointer-events-none absolute inset-0 bg-linear-to-r from-[#060B14]/95 via-[#090E26]/75 to-[#060B14]/55"
// //       />
// //       <div
// //         aria-hidden="true"
// //         className="pointer-events-none absolute inset-0 bg-linear-to-t from-[#060B14]/90 via-transparent to-[#060B14]/45"
// //       />

// //       {/* Foreground Content */}
// //       <div className="relative z-10 mx-auto flex w-full max-w-7xl flex-col justify-between gap-10 lg:flex-row lg:items-end">
// //         <div className="flex max-w-2xl flex-col items-center text-center lg:items-start lg:text-left">
// //           <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-[#FFFFFF]/20 bg-[#060B14]/75 px-3.5 py-1 font-mono text-[10px] text-[#FFFFFF] md:text-xs">
// //             <span className="h-2 w-2 rounded-full bg-[#22D3EE]" />
// //             <span>LED2LEAD GLOBAL</span>
// //             <span className="text-[#FFFFFF]/35">•</span>
// //             <span className="font-bold text-[#22D3EE]">52-WEEKS MODEL</span>
// //           </div>

// //           <h1 className="mb-4 font-poppins text-4xl font-black uppercase leading-[0.94] tracking-[-0.04em] text-[#FFFFFF] min-[425px]:text-[46px] md:text-6xl lg:text-[78px]">
// //             Think Sharp.
// //             <br />
// //             <span className="text-[#22D3EE]">Move Bold.</span>
// //             <br />
// //             <span className="text-[#FFFFFF]">Lead Well.</span>
// //           </h1>

// //           <p
// //             style={{
// //               fontFamily:
// //                 "var(--font-jakarta), 'Plus Jakarta Sans', sans-serif",
// //             }}
// //             className="mb-7 max-w-xl text-sm leading-relaxed text-[#FFFFFF]/85 md:text-base"
// //           >
// //             A continuous leadership movement anchored by weekly alignment
// //             calls, shared accountability, and practical mentorship—carrying
// //             the lessons from our room straight into 2027.
// //           </p>

// //           <div className="flex w-full flex-col items-stretch gap-3 sm:w-auto sm:flex-row sm:items-center">
// //             <button
// //               type="button"
// //               onClick={() => onOpenModal('led2lead_hero_primary')}
// //               className="inline-flex cursor-pointer items-center justify-center gap-2 rounded-xl bg-[#C81E3A] px-6 py-3.5 text-xs font-extrabold uppercase tracking-wider text-[#FFFFFF] transition hover:bg-[#9F1239]"
// //             >
// //               <span>Join Community</span>
// //               <ArrowUpRight className="size-4" />
// //             </button>

// //             <a
// //               href="#highlights"
// //               className="inline-flex cursor-pointer items-center justify-center gap-2 rounded-xl border border-[#FFFFFF]/25 bg-[#060B14]/70 px-6 py-3.5 text-xs font-bold uppercase tracking-wider text-[#FFFFFF] transition hover:border-[#22D3EE] hover:text-[#22D3EE]"
// //             >
// //               <Sparkles className="size-3.5 text-[#22D3EE]" />
// //               <span>Recap Gallery</span>
// //             </a>
// //           </div>
// //         </div>

// //         {/* Subtle Background Slide Controls */}
// //         <div className="flex flex-col items-center gap-3 lg:items-end">
// //           <div className="text-center lg:text-right">
// //             <span className="inline-block rounded bg-[#251896] px-2.5 py-0.5 font-mono text-[11px] font-bold uppercase tracking-wider text-[#22D3EE]">
// //               {currentSlide.tag} · {activeIndex + 1}/{EVENT_HIGHLIGHTS.length}
// //             </span>
// //             <p className="mt-1.5 font-poppins text-sm font-semibold text-[#FFFFFF]/90">
// //               {currentSlide.caption}
// //             </p>
// //           </div>

// //           <div className="flex items-center gap-2">
// //             <button
// //               type="button"
// //               onClick={handlePrev}
// //               aria-label="Previous background highlight"
// //               className="inline-flex h-9 w-9 cursor-pointer items-center justify-center rounded-lg border border-[#FFFFFF]/20 bg-[#060B14]/80 text-[#FFFFFF] transition hover:border-[#22D3EE] hover:text-[#22D3EE]"
// //             >
// //               <ChevronLeft className="size-4" />
// //             </button>

// //             <button
// //               type="button"
// //               onClick={() => setIsPlaying((prev) => !prev)}
// //               aria-label={isPlaying ? 'Pause background slides' : 'Play background slides'}
// //               className="inline-flex h-9 w-9 cursor-pointer items-center justify-center rounded-lg border border-[#FFFFFF]/20 bg-[#060B14]/80 text-[#FFFFFF] transition hover:border-[#22D3EE] hover:text-[#22D3EE]"
// //             >
// //               {isPlaying ? (
// //                 <Pause className="size-4" />
// //               ) : (
// //                 <Play className="size-4" />
// //               )}
// //             </button>

// //             <button
// //               type="button"
// //               onClick={handleNext}
// //               aria-label="Next background highlight"
// //               className="inline-flex h-9 w-9 cursor-pointer items-center justify-center rounded-lg border border-[#FFFFFF]/20 bg-[#060B14]/80 text-[#FFFFFF] transition hover:border-[#22D3EE] hover:text-[#22D3EE]"
// //             >
// //               <ChevronRight className="size-4" />
// //             </button>
// //           </div>

// //           <div className="flex items-center gap-1.5">
// //             {EVENT_HIGHLIGHTS.map((slide, idx) => (
// //               <button
// //                 key={slide.src}
// //                 type="button"
// //                 onClick={() => setActiveIndex(idx)}
// //                 aria-label={`Show ${slide.tag}`}
// //                 className={`h-1.5 cursor-pointer rounded-full transition-all ${
// //                   idx === activeIndex
// //                     ? 'w-7 bg-[#22D3EE]'
// //                     : 'w-2 bg-[#FFFFFF]/30 hover:bg-[#FFFFFF]/65'
// //                 }`}
// //               />
// //             ))}
// //           </div>
// //         </div>
// //       </div>
// //     </section>
// //   )
// // }

// // // 'use client'

// // // import React from 'react'
// // // import { ArrowUpRight, Sparkles } from 'lucide-react'
// // // import { HeroChessBackdrop } from './HeroChessBackdrop'
// // // import { Led2LeadModalSource } from './types'

// // // interface Led2LeadHeroSectionProps {
// // //   onOpenModal: (source: Led2LeadModalSource) => void
// // // }

// // // export function Led2LeadHeroSection({ onOpenModal }: Led2LeadHeroSectionProps) {
// // //   return (
// // //     <section
// // //       id="top"
// // //       className="relative overflow-hidden bg-[#060B14] px-6 pt-10 text-white sm:px-10 md:pt-12 lg:pt-6"
// // //     >
// // //       {/* Full-bleed Chess Background Image (Brighter so board & hand show clearly) */}
// // //       <img
// // //         src="/led2leadChessHero.jpeg"
// // //         alt=""
// // //         aria-hidden="true"
// // //         className="pointer-events-none absolute inset-0 h-full w-full object-cover object-right opacity-80 select-none"
// // //       />

// // //       {/* Directional Overlay: Dark on Left for Text Legibility, Open on Right for Chess Visibility */}
// // //       <div
// // //         aria-hidden="true"
// // //         className="pointer-events-none absolute inset-0 bg-gradient-to-r from-black/85 via-[#071122]/55 to-black/15"
// // //       />
// // //       <div
// // //         aria-hidden="true"
// // //         className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/75 via-transparent to-black/35"
// // //       />

// // //       <div className="relative z-10 mx-auto max-w-7xl">
// // //         <div className="grid grid-cols-1 items-end gap-10 lg:grid-cols-12 lg:gap-8">
// // //           <div className="z-10 flex flex-col items-center pb-8 md:pb-14 lg:col-span-7 lg:items-start lg:pb-16">
// // //             <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-[#60A5FA]/35 bg-[#0F294A]/75 px-3 py-1 font-mono text-[10px] text-[#EFF6FF] backdrop-blur-xs md:text-xs">
// // //               <span className="h-1.5 w-1.5 rounded-full bg-[#3B82F6]" />
// // //               <span>LEADERS &amp; ASPIRING LEADERS</span>
// // //               <span className="text-white/30">•</span>
// // //               <span className="font-bold text-[#60A5FA]">DECEMBER 18 · LAGOS</span>
// // //             </div>

// // //             <h1 className="mb-3 text-center font-poppins text-4xl font-black uppercase leading-[0.94] tracking-[-0.04em] text-white min-[425px]:text-[45px] md:mb-4 md:text-6xl lg:text-left lg:text-[80px]">
// // //               Think Sharp.
// // //               <br />
// // //               <span className="text-[#3B82F6]">Move Bold.</span>
// // //               <br />
// // //               <span className="text-white">Lead Well.</span>
// // //             </h1>

// // //             <p
// // //               style={{
// // //                 fontFamily:
// // //                   "var(--font-jakarta), 'Plus Jakarta Sans', sans-serif",
// // //               }}
// // //               className="mb-5 max-w-xl text-center text-[13px] font-normal leading-relaxed tracking-[-0.01em] text-slate-100 min-[425px]:w-90 md:mb-6 md:text-[15px] lg:w-auto lg:text-left lg:text-[16px]"
// // //             >
// // //               A high-conviction gathering for leaders and aspiring leaders
// // //               stepping into real responsibility—built on clear strategy,
// // //               character, and rooms that move people forward.
// // //             </p>

// // //             <div className="flex w-full flex-col items-stretch gap-2.5 font-poppins min-[425px]:w-90 sm:w-auto sm:flex-row sm:items-center md:gap-4">
// // //               <button
// // //                 type="button"
// // //                 onClick={() => onOpenModal('led2lead_hero_primary')}
// // //                 className="flex cursor-pointer items-center justify-center gap-2 rounded-xl bg-[#1D4ED8] px-6 py-3 text-xs font-bold uppercase tracking-wider text-white shadow-lg shadow-[#1D4ED8]/30 transition-all hover:scale-[1.01] hover:bg-[#2563EB] active:scale-[0.99] md:py-4"
// // //               >
// // //                 <span>Claim Free Pass</span>
// // //                 <ArrowUpRight className="size-4" />
// // //               </button>

// // //               <button
// // //                 type="button"
// // //                 onClick={() => onOpenModal('led2lead_hero_secondary')}
// // //                 className="flex cursor-pointer items-center justify-center gap-2 rounded-xl border border-white/30 bg-black/40 px-6 py-2.5 text-xs font-bold uppercase tracking-wider text-white shadow-xs backdrop-blur-xs transition-all hover:border-[#60A5FA] hover:bg-[#0F294A]/70 active:scale-[0.99] md:py-3.5"
// // //               >
// // //                 <Sparkles className="size-3.5 text-[#60A5FA]" />
// // //                 <span>Quick Onboarding</span>
// // //               </button>
// // //             </div>

// // //             <div className="mt-5 flex flex-wrap items-center justify-center gap-1.5 font-mono text-[9px] text-slate-200 md:mt-8 md:justify-start md:gap-3 md:text-xs">
// // //               <span>DECEMBER 18, 2026</span>
// // //               <span>•</span>
// // //               <span className="font-semibold text-[#60A5FA]">
// // //                 LAGOS LEADERSHIP GATHERING
// // //               </span>
// // //               <span>•</span>
// // //               <span className="inline-flex items-center gap-1.5 rounded border border-[#60A5FA]/35 bg-[#0F294A]/75 px-2 py-0.5 font-bold text-white">
// // //                 <span className="h-1.5 w-1.5 rounded-full bg-[#3B82F6]" />
// // //                 <span>LED2LEAD</span>
// // //               </span>
// // //             </div>
// // //           </div>

// // //           <HeroChessBackdrop />
// // //         </div>
// // //       </div>
// // //     </section>
// // //   )
// // // }
