'use client'

import React, { useEffect, useRef, useState } from 'react'
import { ChevronLeft, ChevronRight, X } from 'lucide-react'

type HighlightItem = {
  src: string
  alt: string
  orientation: 'portrait' | 'landscape'
  tag: string
}

const HIGHLIGHT_IMAGES: HighlightItem[] = [
    { src: '/L2L-19.jpg', alt: 'Led2Lead highlight 06', orientation: 'portrait', tag: 'Ownership' },
  { src: '/L2L-12.jpg', alt: 'Led2Lead highlight 02', orientation: 'portrait', tag: 'Dialogue' },
  { src: '/L2L-14.jpg', alt: 'Led2Lead highlight 03', orientation: 'portrait', tag: 'Convener' },
  { src: '/L2L-17.jpg', alt: 'Led2Lead highlight 04', orientation: 'portrait', tag: 'Community' },
  { src: '/L2L-18.jpg', alt: 'Led2Lead highlight 05', orientation: 'portrait', tag: 'Alignment' },
  { src: '/L2L-63.jpg', alt: 'Led2Lead highlight 07', orientation: 'landscape', tag: 'Wide Room' },
  { src: '/L2L-71.jpg', alt: 'Led2Lead highlight 08', orientation: 'landscape', tag: 'Panel Flow' },
  { src: '/L2L-133.jpg', alt: 'Led2Lead highlight 09', orientation: 'landscape', tag: 'Keynote' },
  { src: '/L2L-139.jpg', alt: 'Led2Lead highlight 10', orientation: 'landscape', tag: 'Builders' },
  { src: '/L2L-27.jpg', alt: 'Led2Lead highlight 10', orientation: 'landscape', tag: 'Builders' },
  { src: '/L2L-142.jpg', alt: 'Led2Lead highlight 11', orientation: 'landscape', tag: 'Carry Forward' },
]

export function HighlightsSection() {
  const trackRef = useRef<HTMLDivElement>(null)
  const slideRefs = useRef<(HTMLDivElement | null)[]>([])

  const [activeIndex, setActiveIndex] = useState(0)
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null)
  const [broken, setBroken] = useState<Record<number, boolean>>({})

  const total = HIGHLIGHT_IMAGES.length

  function scrollToSlide(nextIndex: number) {
    const wrapped = ((nextIndex % total) + total) % total
    setActiveIndex(wrapped)
    const el = slideRefs.current[wrapped]
    const track = trackRef.current
    if (el && track) {
      const targetLeft = el.offsetLeft - track.offsetLeft
      track.scrollTo({ left: targetLeft, behavior: 'smooth' })
    }
  }

  function handleTrackScroll() {
    const track = trackRef.current
    if (!track) return
    const currentLeft = track.scrollLeft
    let closest = 0
    let minDist = Infinity
    slideRefs.current.forEach((el, i) => {
      if (!el) return
      const dist = Math.abs(el.offsetLeft - track.offsetLeft - currentLeft)
      if (dist < minDist) {
        minDist = dist
        closest = i
      }
    })
    setActiveIndex(closest)
  }

  useEffect(() => {
    function onKey(e: KeyboardEvent) {
      if (lightboxIndex !== null) {
        if (e.key === 'Escape') setLightboxIndex(null)
        if (e.key === 'ArrowLeft') {
          setLightboxIndex((i) => (i === null ? null : (i - 1 + total) % total))
        }
        if (e.key === 'ArrowRight') {
          setLightboxIndex((i) => (i === null ? null : (i + 1) % total))
        }
        return
      }
      if (e.key === 'ArrowLeft') scrollToSlide(activeIndex - 1)
      if (e.key === 'ArrowRight') scrollToSlide(activeIndex + 1)
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [activeIndex, lightboxIndex, total])

  const progressPct = ((activeIndex + 1) / total) * 100

  return (
    <section
      id="highlights"
      className="flex flex-col justify-center border-t border-[#251896]/10 bg-[#FFFFFF] py-8 md:py-10 lg:min-h-[calc(100vh-8rem)] lg:max-h-225"
    >
      <div className="mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-10">
        <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <div className="inline-flex items-center gap-2 rounded-full border border-[#251896]/20 bg-[#251896]/5 px-3 py-0.5 font-mono text-[11px] font-bold uppercase tracking-wider text-[#251896]">
              <span className="size-2 rounded-full bg-[#22D3EE]" />
              <span>Highlights Preview</span>
            </div>
            <h2 className="mt-2 text-2xl font-black uppercase tracking-tight text-[#251896] sm:text-3xl lg:text-4xl">
              Moments From <span className="text-[#C81E3A]">The Room</span>
            </h2>
          </div>

          <div className="flex items-center gap-2">
            <span className="mr-1 rounded-full bg-[#251896] px-3 py-1 font-mono text-xs font-bold text-[#FFFFFF]">
              {String(activeIndex + 1).padStart(2, '0')} / {String(total).padStart(2, '0')}
            </span>
            <button
              type="button"
              onClick={() => scrollToSlide(activeIndex - 1)}
              aria-label="Previous highlight"
              className="inline-flex size-9 cursor-pointer items-center justify-center rounded-full border border-[#251896]/20 bg-[#FFFFFF] text-[#251896] transition hover:border-[#22D3EE] hover:bg-[#251896] hover:text-[#FFFFFF]"
            >
              <ChevronLeft className="size-4" />
            </button>
            <button
              type="button"
              onClick={() => scrollToSlide(activeIndex + 1)}
              aria-label="Next highlight"
              className="inline-flex size-9 cursor-pointer items-center justify-center rounded-full border border-[#251896]/20 bg-[#FFFFFF] text-[#251896] transition hover:border-[#22D3EE] hover:bg-[#251896] hover:text-[#FFFFFF]"
            >
              <ChevronRight className="size-4" />
            </button>
          </div>
        </div>

        <div className="mt-4 h-1 w-full overflow-hidden rounded-full bg-[#251896]/10">
          <div
            className="h-full rounded-full bg-linear-to-r from-[#251896] via-[#C81E3A] to-[#22D3EE] transition-all duration-300"
            style={{ width: `${progressPct}%` }}
          />
        </div>
      </div>

      <div
        ref={trackRef}
        onScroll={handleTrackScroll}
        className="mt-5 md:mt-12 flex snap-x snap-mandatory items-start gap-3.5 overflow-x-auto px-4 pb-2 sm:gap-4 sm:px-6 lg:px-10 scrollbar-none [&::-webkit-scrollbar]:hidden"
      >
        {HIGHLIGHT_IMAGES.map((item, i) => {
          const isActive = i === activeIndex
          const isPortrait = item.orientation === 'portrait'

          return (
            <div
              key={item.src}
              ref={(node) => {
                slideRefs.current[i] = node
              }}
              className={`shrink-0 snap-start ${
                isPortrait
                  ? 'w-[68vw] sm:w-[38vw] md:w-[27vw] lg:w-[21vw]'
                  : 'w-[86vw] sm:w-[62vw] md:w-[46vw] lg:w-[36vw]'
              }`}
            >
              <button
                type="button"
                onClick={() => setLightboxIndex(i)}
                className={`group flex w-full cursor-pointer flex-col overflow-hidden rounded-2xl border bg-[#FFFFFF] text-left transition ${
                  isActive
                    ? 'border-[#251896] shadow-md shadow-[#251896]/10 ring-2 ring-[#22D3EE]/60'
                    : 'border-[#251896]/15 hover:border-[#251896]/40'
                }`}
              >
                <div className="flex items-center justify-between border-b border-[#251896]/10 bg-[#251896]/3 px-3 py-1.5 font-mono text-[10px] font-bold uppercase tracking-widest">
                  <span className="text-[#251896]">
                    {String(i + 1).padStart(2, '0')}
                  </span>
                  <span className={isActive ? 'text-[#C81E3A]' : 'text-[#251896]/60'}>
                    {item.tag}
                  </span>
                </div>

                <div
                  className={`relative w-full overflow-hidden bg-[#FFFFFF] ${
                    isPortrait
                      ? 'h-62.5 sm:h-70 lg:h-77.5'
                      : 'h-50 sm:h-60 lg:h-67.5'
                  }`}
                >
                  {!broken[i] ? (
                    <img
                      src={item.src}
                      alt={item.alt}
                      loading="lazy"
                      onError={() => setBroken((b) => ({ ...b, [i]: true }))}
                      className="h-full w-full object-cover object-top transition-transform duration-500 group-hover:scale-[1.03]"
                    />
                  ) : (
                    <div className="flex h-full w-full items-center justify-center bg-[#251896] p-6 font-mono text-xs font-bold text-[#22D3EE]">
                      {item.alt}
                    </div>
                  )}
                </div>

                <div className="flex items-center justify-end border-t border-[#251896]/10 px-3 py-2">
                  <span className="font-mono text-[10px] font-bold uppercase tracking-wider text-[#251896] group-hover:text-[#C81E3A]">
                    Open photo
                  </span>
                </div>
              </button>
            </div>
          )
        })}
      </div>

      {/* Footer Strip: Dots + Note */}
      <div className="mx-auto mt-3 flex w-full max-w-7xl flex-col gap-2 px-4 sm:flex-row sm:items-center sm:justify-between sm:px-6 lg:px-10">
        <div className="flex flex-wrap items-center gap-1.5">
          {HIGHLIGHT_IMAGES.map((item, i) => (
            <button
              key={item.src}
              type="button"
              onClick={() => scrollToSlide(i)}
              aria-label={`Go to highlight ${i + 1}`}
              className={`h-2 cursor-pointer rounded-full transition-all ${
                i === activeIndex
                  ? 'w-7 bg-[#C81E3A]'
                  : 'w-2 bg-[#251896]/20 hover:bg-[#22D3EE]'
              }`}
            />
          ))}
        </div>

        <p className="font-mono text-[11px] uppercase tracking-wider text-[#251896]/60">
          Just a few selected shots from the gathering.
        </p>
      </div>

      {/* Lightbox */}
      {lightboxIndex !== null && (
        <div
          role="dialog"
          aria-modal="true"
          onClick={() => setLightboxIndex(null)}
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#251896]/92 p-4 backdrop-blur-xs"
        >
          <button
            type="button"
            aria-label="Close preview"
            onClick={() => setLightboxIndex(null)}
            className="absolute right-4 top-4 inline-flex size-10 cursor-pointer items-center justify-center rounded-full border border-[#FFFFFF]/25 bg-[#251896] text-[#FFFFFF] transition hover:border-[#22D3EE] hover:text-[#22D3EE]"
          >
            <X className="size-5" />
          </button>

          <button
            type="button"
            aria-label="Previous photo"
            onClick={(e) => {
              e.stopPropagation()
              setLightboxIndex((i) => (i === null ? null : (i - 1 + total) % total))
            }}
            className="absolute left-3 top-1/2 inline-flex size-10 -translate-y-1/2 cursor-pointer items-center justify-center rounded-full border border-[#FFFFFF]/25 bg-[#251896] text-[#FFFFFF] transition hover:border-[#22D3EE] hover:text-[#22D3EE] sm:left-6"
          >
            <ChevronLeft className="size-5" />
          </button>

          <div
            onClick={(e) => e.stopPropagation()}
            className="flex max-h-[88vh] max-w-5xl flex-col items-center"
          >
            <img
              src={HIGHLIGHT_IMAGES[lightboxIndex].src}
              alt={HIGHLIGHT_IMAGES[lightboxIndex].alt}
              className="max-h-[80vh] w-auto rounded-2xl border border-[#FFFFFF]/20 bg-[#FFFFFF] object-contain shadow-2xl"
            />
            <span className="mt-3 font-mono text-xs font-bold uppercase tracking-widest text-[#22D3EE]">
              {String(lightboxIndex + 1).padStart(2, '0')} / {String(total).padStart(2, '0')} ·{' '}
              {HIGHLIGHT_IMAGES[lightboxIndex].tag}
            </span>
          </div>

          <button
            type="button"
            aria-label="Next photo"
            onClick={(e) => {
              e.stopPropagation()
              setLightboxIndex((i) => (i === null ? null : (i + 1) % total))
            }}
            className="absolute right-3 top-1/2 inline-flex size-10 -translate-y-1/2 cursor-pointer items-center justify-center rounded-full border border-[#FFFFFF]/25 bg-[#251896] text-[#FFFFFF] transition hover:border-[#22D3EE] hover:text-[#22D3EE] sm:right-6"
          >
            <ChevronRight className="size-5" />
          </button>
        </div>
      )}
    </section>
  )
}

// 'use client'

// import React, { useEffect, useRef, useState } from 'react'
// import { ChevronLeft, ChevronRight, X } from 'lucide-react'

// type HighlightItem = {
//   src: string
//   alt: string
//   orientation: 'portrait' | 'landscape'
//   tag: string
// }

// const HIGHLIGHT_IMAGES: HighlightItem[] = [
//   { src: '/L2L-10.jpg', alt: 'Led2Lead highlight L2L-10', orientation: 'portrait', tag: 'Room Moments' },
//   { src: '/L2L-12.jpg', alt: 'Led2Lead highlight L2L-12', orientation: 'portrait', tag: 'Dialogue' },
//   { src: '/L2L-14.jpg', alt: 'Led2Lead highlight L2L-14', orientation: 'portrait', tag: 'Convener' },
//   { src: '/L2L-17.jpg', alt: 'Led2Lead highlight L2L-17', orientation: 'portrait', tag: 'Community' },
//   { src: '/L2L-18.jpg', alt: 'Led2Lead highlight L2L-18', orientation: 'portrait', tag: 'Alignment' },
//   { src: '/L2L-19.jpg', alt: 'Led2Lead highlight L2L-19', orientation: 'portrait', tag: 'Ownership' },
//   { src: '/L2L-63.jpg', alt: 'Led2Lead highlight L2L-63', orientation: 'landscape', tag: 'Wide Room' },
//   { src: '/L2L-71.jpg', alt: 'Led2Lead highlight L2L-71', orientation: 'landscape', tag: 'Panel Flow' },
//   { src: '/L2L-133.jpg', alt: 'Led2Lead highlight L2L-133', orientation: 'landscape', tag: 'Keynote' },
//   { src: '/L2L-139.jpg', alt: 'Led2Lead highlight L2L-139', orientation: 'landscape', tag: 'Builders' },
//   { src: '/L2L-142.jpg', alt: 'Led2Lead highlight L2L-142', orientation: 'landscape', tag: 'Carry Forward' },
// ]

// export function HighlightsSection() {
//   const trackRef = useRef<HTMLDivElement>(null)
//   const slideRefs = useRef<(HTMLDivElement | null)[]>([])

//   const [activeIndex, setActiveIndex] = useState(0)
//   const [lightboxIndex, setLightboxIndex] = useState<number | null>(null)
//   const [broken, setBroken] = useState<Record<number, boolean>>({})

//   const total = HIGHLIGHT_IMAGES.length

//   function scrollToSlide(nextIndex: number) {
//     const wrapped = ((nextIndex % total) + total) % total
//     setActiveIndex(wrapped)
//     const el = slideRefs.current[wrapped]
//     const track = trackRef.current
//     if (el && track) {
//       const targetLeft = el.offsetLeft - track.offsetLeft
//       track.scrollTo({ left: targetLeft, behavior: 'smooth' })
//     }
//   }

//   function handleTrackScroll() {
//     const track = trackRef.current
//     if (!track) return
//     const currentLeft = track.scrollLeft
//     let closest = 0
//     let minDist = Infinity
//     slideRefs.current.forEach((el, i) => {
//       if (!el) return
//       const dist = Math.abs(el.offsetLeft - track.offsetLeft - currentLeft)
//       if (dist < minDist) {
//         minDist = dist
//         closest = i
//       }
//     })
//     setActiveIndex(closest)
//   }

//   useEffect(() => {
//     function onKey(e: KeyboardEvent) {
//       if (lightboxIndex !== null) {
//         if (e.key === 'Escape') setLightboxIndex(null)
//         if (e.key === 'ArrowLeft') {
//           setLightboxIndex((i) => (i === null ? null : (i - 1 + total) % total))
//         }
//         if (e.key === 'ArrowRight') {
//           setLightboxIndex((i) => (i === null ? null : (i + 1) % total))
//         }
//         return
//       }
//       if (e.key === 'ArrowLeft') scrollToSlide(activeIndex - 1)
//       if (e.key === 'ArrowRight') scrollToSlide(activeIndex + 1)
//     }
//     window.addEventListener('keydown', onKey)
//     return () => window.removeEventListener('keydown', onKey)
//   }, [activeIndex, lightboxIndex, total])

//   const progressPct = ((activeIndex + 1) / total) * 100

//   return (
//     <section
//       id="highlights"
//       className="border-t border-[#251896]/10 bg-[#FFFFFF] py-14 md:py-20"
//     >
//       <div className="mx-auto max-w-7xl px-4 sm:px-8 lg:px-12">
//         {/* Header */}
//         <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
//           <div>
//             <div className="inline-flex items-center gap-2 rounded-full border border-[#251896]/20 bg-[#251896]/5 px-3.5 py-1 font-mono text-xs font-bold uppercase tracking-wider text-[#251896]">
//               <span className="size-2 rounded-full bg-[#22D3EE]" />
//               <span>Contact Sheet Preview</span>
//             </div>
//             <h2 className="mt-3 text-3xl font-black uppercase tracking-tight text-[#251896] sm:text-4xl">
//               Moments From <span className="text-[#C81E3A]">The Room</span>
//             </h2>
//           </div>

//           <div className="flex items-center gap-2">
//             <span className="mr-1 rounded-full bg-[#251896] px-3 py-1.5 font-mono text-xs font-bold text-[#FFFFFF]">
//               {String(activeIndex + 1).padStart(2, '0')} / {String(total).padStart(2, '0')}
//             </span>
//             <button
//               type="button"
//               onClick={() => scrollToSlide(activeIndex - 1)}
//               aria-label="Previous highlight"
//               className="inline-flex size-10 cursor-pointer items-center justify-center rounded-full border border-[#251896]/20 bg-[#FFFFFF] text-[#251896] transition hover:border-[#22D3EE] hover:bg-[#251896] hover:text-[#FFFFFF]"
//             >
//               <ChevronLeft className="size-5" />
//             </button>
//             <button
//               type="button"
//               onClick={() => scrollToSlide(activeIndex + 1)}
//               aria-label="Next highlight"
//               className="inline-flex size-10 cursor-pointer items-center justify-center rounded-full border border-[#251896]/20 bg-[#FFFFFF] text-[#251896] transition hover:border-[#22D3EE] hover:bg-[#251896] hover:text-[#FFFFFF]"
//             >
//               <ChevronRight className="size-5" />
//             </button>
//           </div>
//         </div>

//         {/* Hairline Progress Bar */}
//         <div className="mt-6 h-1 w-full overflow-hidden rounded-full bg-[#251896]/10">
//           <div
//             className="h-full rounded-full bg-gradient-to-r from-[#251896] via-[#C81E3A] to-[#22D3EE] transition-all duration-300"
//             style={{ width: `${progressPct}%` }}
//           />
//         </div>
//       </div>

//       {/* Responsive Snap Carousel Track */}
//       <div
//         ref={trackRef}
//         onScroll={handleTrackScroll}
//         className="mt-7 flex snap-x snap-mandatory items-start gap-4 overflow-x-auto px-4 pb-3 sm:gap-5 sm:px-8 lg:px-12 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
//       >
//         {HIGHLIGHT_IMAGES.map((item, i) => {
//           const isActive = i === activeIndex
//           const isPortrait = item.orientation === 'portrait'

//           return (
//             <div
//               key={item.src}
//               ref={(node) => {
//                 slideRefs.current[i] = node
//               }}
//               className={`shrink-0 snap-start ${
//                 isPortrait
//                   ? 'w-[72vw] sm:w-[44vw] md:w-[31vw] lg:w-[24vw]'
//                   : 'w-[88vw] sm:w-[66vw] md:w-[54vw] lg:w-[44vw]'
//               }`}
//             >
//               <button
//                 type="button"
//                 onClick={() => setLightboxIndex(i)}
//                 className={`group flex w-full cursor-pointer flex-col overflow-hidden rounded-2xl border bg-[#FFFFFF] text-left transition ${
//                   isActive
//                     ? 'border-[#251896] shadow-lg shadow-[#251896]/10 ring-2 ring-[#22D3EE]/60'
//                     : 'border-[#251896]/15 hover:border-[#251896]/40'
//                 }`}
//               >
//                 <div className="flex items-center justify-between border-b border-[#251896]/10 bg-[#251896]/[0.03] px-3.5 py-2 font-mono text-[10px] font-bold uppercase tracking-widest">
//                   <span className="text-[#251896]">
//                     NO. {String(i + 1).padStart(2, '0')}
//                   </span>
//                   <span className={isActive ? 'text-[#C81E3A]' : 'text-[#251896]/60'}>
//                     {item.tag}
//                   </span>
//                 </div>

//                 <div
//                   className={`relative w-full overflow-hidden bg-[#FFFFFF] ${
//                     isPortrait ? 'aspect-[3/4]' : 'aspect-[4/3]'
//                   }`}
//                 >
//                   {!broken[i] ? (
//                     <img
//                       src={item.src}
//                       alt={item.alt}
//                       loading="lazy"
//                       onError={() => setBroken((b) => ({ ...b, [i]: true }))}
//                       className="h-full w-full object-cover object-top transition-transform duration-500 group-hover:scale-[1.03]"
//                     />
//                   ) : (
//                     <div className="flex h-full w-full items-center justify-center bg-[#251896] p-6 font-mono text-xs font-bold text-[#22D3EE]">
//                       {item.alt}
//                     </div>
//                   )}
//                 </div>

//                 <div className="flex items-center justify-between border-t border-[#251896]/10 px-3.5 py-2.5">
//                   <span className="font-mono text-[10px] font-bold uppercase tracking-wider text-[#251896]/70">
//                     {item.src.replace('/', '')}
//                   </span>
//                   <span className="font-mono text-[10px] font-bold uppercase tracking-wider text-[#251896] group-hover:text-[#C81E3A]">
//                     Inspect →
//                   </span>
//                 </div>
//               </button>
//             </div>
//           )
//         })}
//       </div>

//       {/* Footer Strip: Dots + "Just a few" note */}
//       <div className="mx-auto mt-4 flex max-w-7xl flex-col gap-3 px-4 sm:flex-row sm:items-center sm:justify-between sm:px-8 lg:px-12">
//         <div className="flex flex-wrap items-center gap-1.5">
//           {HIGHLIGHT_IMAGES.map((item, i) => (
//             <button
//               key={item.src}
//               type="button"
//               onClick={() => scrollToSlide(i)}
//               aria-label={`Go to highlight ${i + 1}`}
//               className={`h-2 cursor-pointer rounded-full transition-all ${
//                 i === activeIndex
//                   ? 'w-7 bg-[#C81E3A]'
//                   : 'w-2 bg-[#251896]/20 hover:bg-[#22D3EE]'
//               }`}
//             />
//           ))}
//         </div>

//         <p className="font-mono text-[11px] uppercase tracking-wider text-[#251896]/60">
//           Just a few selected shots from the gathering.
//         </p>
//       </div>

//       {/* Lightbox */}
//       {lightboxIndex !== null && (
//         <div
//           role="dialog"
//           aria-modal="true"
//           onClick={() => setLightboxIndex(null)}
//           className="fixed inset-0 z-50 flex items-center justify-center bg-[#251896]/92 p-4 backdrop-blur-xs"
//         >
//           <button
//             type="button"
//             aria-label="Close preview"
//             onClick={() => setLightboxIndex(null)}
//             className="absolute right-4 top-4 inline-flex size-10 cursor-pointer items-center justify-center rounded-full border border-[#FFFFFF]/25 bg-[#251896] text-[#FFFFFF] transition hover:border-[#22D3EE] hover:text-[#22D3EE]"
//           >
//             <X className="size-5" />
//           </button>

//           <button
//             type="button"
//             aria-label="Previous photo"
//             onClick={(e) => {
//               e.stopPropagation()
//               setLightboxIndex((i) => (i === null ? null : (i - 1 + total) % total))
//             }}
//             className="absolute left-3 top-1/2 inline-flex size-10 -translate-y-1/2 cursor-pointer items-center justify-center rounded-full border border-[#FFFFFF]/25 bg-[#251896] text-[#FFFFFF] transition hover:border-[#22D3EE] hover:text-[#22D3EE] sm:left-6"
//           >
//             <ChevronLeft className="size-5" />
//           </button>

//           <div
//             onClick={(e) => e.stopPropagation()}
//             className="flex max-h-[88vh] max-w-5xl flex-col items-center"
//           >
//             <img
//               src={HIGHLIGHT_IMAGES[lightboxIndex].src}
//               alt={HIGHLIGHT_IMAGES[lightboxIndex].alt}
//               className="max-h-[80vh] w-auto rounded-2xl border border-[#FFFFFF]/20 bg-[#FFFFFF] object-contain shadow-2xl"
//             />
//             <span className="mt-3 font-mono text-xs font-bold uppercase tracking-widest text-[#22D3EE]">
//               {String(lightboxIndex + 1).padStart(2, '0')} / {String(total).padStart(2, '0')} ·{' '}
//               {HIGHLIGHT_IMAGES[lightboxIndex].tag}
//             </span>
//           </div>

//           <button
//             type="button"
//             aria-label="Next photo"
//             onClick={(e) => {
//               e.stopPropagation()
//               setLightboxIndex((i) => (i === null ? null : (i + 1) % total))
//             }}
//             className="absolute right-3 top-1/2 inline-flex size-10 -translate-y-1/2 cursor-pointer items-center justify-center rounded-full border border-[#FFFFFF]/25 bg-[#251896] text-[#FFFFFF] transition hover:border-[#22D3EE] hover:text-[#22D3EE] sm:right-6"
//           >
//             <ChevronRight className="size-5" />
//           </button>
//         </div>
//       )}
//     </section>
//   )
// }



// // 'use client'

// // import React, { useEffect, useState } from 'react'
// // import { ChevronLeft, ChevronRight, Images } from 'lucide-react'

// // const HIGHLIGHT_SLIDES = [
// //   {
// //     src: '/led2lead-highlights/01.jpg',
// //     number: '01',
// //     title: 'Opening Alignment',
// //     caption: 'Setting the tone for clarity and conviction.',
// //   },
// //   {
// //     src: '/led2lead-highlights/02.jpg',
// //     number: '02',
// //     title: 'Strategy Conversations',
// //     caption: 'Honest discussions on stepping up to lead.',
// //   },
// //   {
// //     src: '/led2lead-highlights/03.jpg',
// //     number: '03',
// //     title: 'In The Room',
// //     caption: 'Builders and emerging leaders connecting.',
// //   },
// // //   {
// //     src: '/led2lead-highlights/04.jpg',
// //     number: '04',
// //     title: 'Practical Takeaways',
// //     caption: 'Turning insight into repeatable weekly habits.',
// //   },
// //   {
// //     src: '/led2lead-highlights/05.jpg',
// //     number: '05',
// //     title: 'Into 2027',
// //     caption: 'Carrying the momentum into the 52-week rhythm.',
// //   },
// // ]

// // export function HighlightsSection() {
// //   const [active, setActive] = useState(0)
// //   const [broken, setBroken] = useState<Record<number, boolean>>({})

// //   useEffect(() => {
// //     const id = setInterval(() => {
// //       setActive((i) => (i + 1) % HIGHLIGHT_SLIDES.length)
// //     }, 5000)
// //     return () => clearInterval(id)
// //   }, [])

// //   const current = HIGHLIGHT_SLIDES[active]

// //   const prev = () =>
// //     setActive((i) => (i === 0 ? HIGHLIGHT_SLIDES.length - 1 : i - 1))
// //   const next = () => setActive((i) => (i + 1) % HIGHLIGHT_SLIDES.length)

// //   return (
// //     <section
// //       id="highlights"
// //       className="border-t border-[#251896]/10 bg-[#FFFFFF] px-4 py-14 sm:px-8 md:py-20 lg:px-12"
// //     >
// //       <div className="mx-auto max-w-7xl">
// //         <div className="flex flex-wrap items-end justify-between gap-4">
// //           <div>
// //             <span className="inline-block rounded-full border border-[#251896]/20 bg-[#251896]/5 px-3.5 py-1 font-mono text-xs font-bold uppercase tracking-wider text-[#251896]">
// //               Highlights
// //             </span>
// //             <h2 className="mt-3 text-3xl font-black uppercase tracking-tight text-[#251896] sm:text-4xl">
// //               A Few Moments <span className="text-[#C81E3A]">From The Room</span>
// //             </h2>
// //           </div>

// //           <div className="flex items-center gap-2">
// //             <button
// //               type="button"
// //               onClick={prev}
// //               aria-label="Previous photo"
// //               className="inline-flex size-10 cursor-pointer items-center justify-center rounded-full border border-[#251896]/20 text-[#251896] transition hover:border-[#22D3EE] hover:bg-[#251896] hover:text-[#FFFFFF]"
// //             >
// //               <ChevronLeft className="size-5" />
// //             </button>
// //             <button
// //               type="button"
// //               onClick={next}
// //               aria-label="Next photo"
// //               className="inline-flex size-10 cursor-pointer items-center justify-center rounded-full border border-[#251896]/20 text-[#251896] transition hover:border-[#22D3EE] hover:bg-[#251896] hover:text-[#FFFFFF]"
// //             >
// //               <ChevronRight className="size-5" />
// //             </button>
// //           </div>
// //         </div>

// //         <div className="mt-8 grid grid-cols-1 gap-5 lg:grid-cols-12">
// //           {/* Active Stage */}
// //           <div className="relative overflow-hidden rounded-3xl border border-[#251896]/15 bg-[#07152B] lg:col-span-7">
// //             <div className="relative aspect-[4/3] w-full">
// //               {!broken[active] ? (
// //                 <img
// //                   src={current.src}
// //                   alt={current.title}
// //                   onError={() => setBroken((b) => ({ ...b, [active]: true }))}
// //                   className="h-full w-full object-cover object-top"
// //                 />
// //               ) : (
// //                 <div className="flex h-full w-full flex-col items-center justify-center p-8 text-center text-[#FFFFFF]">
// //                   <Images className="size-8 text-[#22D3EE]" />
// //                   <p className="mt-3 font-mono text-xs uppercase tracking-widest text-[#22D3EE]">
// //                     Frame {current.number} / 05
// //                   </p>
// //                   <p className="mt-1 text-base font-bold">{current.title}</p>
// //                 </div>
// //               )}

// //               <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#07152B] via-[#07152B]/70 to-transparent p-5 text-[#FFFFFF] sm:p-6">
// //                 <span className="font-mono text-[10px] font-bold uppercase tracking-widest text-[#22D3EE]">
// //                   {current.number} / 05 · Selected Preview
// //                 </span>
// //                 <h3 className="mt-1 text-lg font-extrabold sm:text-xl">
// //                   {current.title}
// //                 </h3>
// //                 <p
// //                   style={{
// //                     fontFamily:
// //                       "var(--font-jakarta), 'Plus Jakarta Sans', sans-serif",
// //                   }}
// //                   className="mt-1 text-xs text-[#FFFFFF]/80 sm:text-sm"
// //                 >
// //                   {current.caption}
// //                 </p>
// //               </div>
// //             </div>
// //           </div>

// //           {/* 5-Frame Selector Deck */}
// //           <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:col-span-5 lg:grid-cols-2">
// //             {HIGHLIGHT_SLIDES.map((slide, idx) => {
// //               const isActive = idx === active
// //               const isLast = idx === HIGHLIGHT_SLIDES.length - 1
// //               return (
// //                 <button
// //                   key={slide.src}
// //                   type="button"
// //                   onClick={() => setActive(idx)}
// //                   className={`group relative flex cursor-pointer flex-col justify-between overflow-hidden rounded-2xl border p-3.5 text-left transition ${
// //                     isActive
// //                       ? 'border-[#251896] bg-[#251896] text-[#FFFFFF] shadow-lg shadow-[#251896]/15'
// //                       : 'border-[#251896]/15 bg-[#FFFFFF] text-[#251896] hover:border-[#22D3EE]'
// //                   } ${isLast ? 'col-span-2 sm:col-span-1 lg:col-span-2' : ''}`}
// //                 >
// //                   <div className="flex items-center justify-between gap-2">
// //                     <span
// //                       className={`font-mono text-[10px] font-bold uppercase tracking-widest ${
// //                         isActive ? 'text-[#22D3EE]' : 'text-[#C81E3A]'
// //                       }`}
// //                     >
// //                       {slide.number}
// //                     </span>
// //                     <span
// //                       className={`h-1.5 w-6 rounded-full transition-all ${
// //                         isActive ? 'bg-[#22D3EE]' : 'bg-[#251896]/15'
// //                       }`}
// //                     />
// //                   </div>

// //                   <div className="mt-4">
// //                     <p className="text-sm font-extrabold leading-snug">
// //                       {slide.title}
// //                     </p>
// //                     <p
// //                       style={{
// //                         fontFamily:
// //                           "var(--font-jakarta), 'Plus Jakarta Sans', sans-serif",
// //                       }}
// //                       className={`mt-1 line-clamp-2 text-xs ${
// //                         isActive ? 'text-[#FFFFFF]/75' : 'text-[#251896]/65'
// //                       }`}
// //                     >
// //                       {slide.caption}
// //                     </p>
// //                   </div>
// //                 </button>
// //               )
// //             })}
// //           </div>
// //         </div>

// //         <p className="mt-4 font-mono text-[11px] uppercase tracking-wider text-[#251896]/55">
// //           Showing 5 curated shots from the gathering.
// //         </p>
// //       </div>
// //     </section>
// //   )
// // }

// // // 'use client'

// // // import React, { useState } from 'react'
// // // import { ArrowUpRight, X } from 'lucide-react'

// // // interface HighlightItem {
// // //   id: string
// // //   src: string
// // //   alt: string
// // //   tag: string
// // //   title: string
// // //   note: string
// // // }

// // // const HIGHLIGHTS: HighlightItem[] = [
// // //   {
// // //     id: 'h1',
// // //     src: '/led2lead-highlights/slide-1.jpg',
// // //     alt: 'Opening session moments from Led2Lead',
// // //     tag: '01 · Opening',
// // //     title: 'Room Alignment & Charge',
// // //     note: 'Setting the standard for leadership in public and private rooms.',
// // //   },
// // //   {
// // //     id: 'h2',
// // //     src: '/led2lead-highlights/slide-2.jpg',
// // //     alt: 'Roundtable leadership conversation at Led2Lead',
// // //     tag: '02 · Dialogue',
// // //     title: 'Honest Floor Conversations',
// // //     note: 'Practical trade-offs from operators who have carried responsibility.',
// // //   },
// // //   {
// // //     id: 'h3',
// // //     src: '/led2lead-highlights/slide-3.jpg',
// // //     alt: 'Builders and community members connecting',
// // //     tag: '03 · Community',
// // //     title: 'Cross-Room Connections',
// // //     note: 'Founders, creatives, and emerging leads comparing notes.',
// // //   },
// // //   {
// // //     id: 'h4',
// // //     src: '/led2lead-highlights/slide-4.jpg',
// // //     alt: 'Cohort notes and breakout reflections',
// // //     tag: '04 · Takeaways',
// // //     title: 'Notes Into Action',
// // //     note: 'Turning big ideas into weekly habits for the 2027 cycle.',
// // //   },
// // //   {
// // //     id: 'h5',
// // //     src: '/led2lead-highlights/slide-5.jpg',
// // //     alt: 'Closing recap from the Led2Lead gathering',
// // //     tag: '05 · Legacy',
// // //     title: 'Carrying Momentum Forward',
// // //     note: 'The gathering concluded, but the 52-week cadence continues.',
// // //   },
// // // ]

// // // export function HighlightsSection() {
// // //   const [selected, setSelected] = useState<HighlightItem | null>(null)
// // //   const [broken, setBroken] = useState<Record<string, boolean>>({})

// // //   return (
// // //     <section
// // //       id="highlights"
// // //       className="scroll-mt-20 border-t border-[#251896]/10 bg-[#FFFFFF] px-4 py-16 font-poppins text-[#251896] sm:px-8 lg:px-12 lg:py-24"
// // //     >
// // //       <div className="mx-auto max-w-7xl">
// // //         {/* Section Header */}
// // //         <div className="mb-10 flex flex-col justify-between gap-6 md:flex-row md:items-end">
// // //           <div>
// // //             <div className="mb-3 inline-flex items-center gap-2 rounded-full border border-[#251896]/15 bg-[#FFFFFF] px-3 py-1 font-mono text-[11px] font-bold uppercase tracking-wider text-[#251896]">
// // //               <span className="h-1.5 w-1.5 rounded-full bg-[#C81E3A]" />
// // //               <span>Event Archive</span>
// // //             </div>
// // //             <h2 className="text-3xl font-black uppercase tracking-[-0.03em] text-[#251896] sm:text-4xl lg:text-5xl">
// // //               Led2Lead <span className="text-[#C81E3A]">Highlights</span>
// // //             </h2>
// // //           </div>

// // //           <p
// // //             style={{
// // //               fontFamily:
// // //                 "var(--font-jakarta), 'Plus Jakarta Sans', sans-serif",
// // //             }}
// // //             className="max-w-md text-sm leading-relaxed text-[#251896]/75"
// // //           >
// // //             Portrait moments and room snapshots from our gathering, framed so
// // //             vertical shots keep their full composition.
// // //           </p>
// // //         </div>

// // //         {/* Portrait-Safe Gallery Grid */}
// // //         <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-5">
// // //           {HIGHLIGHTS.map((item) => {
// // //             const isBroken = Boolean(broken[item.id])

// // //             return (
// // //               <button
// // //                 key={item.id}
// // //                 type="button"
// // //                 onClick={() => setSelected(item)}
// // //                 className="group relative flex cursor-pointer flex-col overflow-hidden rounded-2xl border border-[#251896]/12 bg-[#251896] text-left shadow-xs transition hover:-translate-y-0.5 hover:border-[#C81E3A]"
// // //               >
// // //                 <div className="relative aspect-3/4 w-full overflow-hidden bg-[#060B14]">
// // //                   {!isBroken ? (
// // //                     <img
// // //                       src={item.src}
// // //                       alt={item.alt}
// // //                       onError={() =>
// // //                         setBroken((prev) => ({ ...prev, [item.id]: true }))
// // //                       }
// // //                       className="h-full w-full object-cover object-top transition duration-500 group-hover:scale-105"
// // //                     />
// // //                   ) : (
// // //                     <div className="flex h-full w-full flex-col justify-between bg-linear-to-b from-[#251896] to-[#060B14] p-5 text-[#FFFFFF]">
// // //                       <span className="w-fit rounded bg-[#22D3EE] px-2 py-0.5 font-mono text-[10px] font-black uppercase text-[#251896]">
// // //                         {item.tag}
// // //                       </span>
// // //                       <p className="font-mono text-[11px] text-[#FFFFFF]/70">
// // //                         {item.src}
// // //                       </p>
// // //                     </div>
// // //                   )}

// // //                   <div
// // //                     aria-hidden="true"
// // //                     className="pointer-events-none absolute inset-x-0 bottom-0 h-28 bg-linear-to-t from-[#060B14] via-[#060B14]/55 to-transparent"
// // //                   />

// // //                   <span className="absolute left-3 top-3 rounded bg-[#C81E3A] px-2 py-0.5 font-mono text-[10px] font-bold uppercase tracking-wider text-[#FFFFFF]">
// // //                     {item.tag}
// // //                   </span>

// // //                   <span className="absolute right-3 top-3 inline-flex h-7 w-7 items-center justify-center rounded-full bg-[#FFFFFF] text-[#251896] transition group-hover:bg-[#22D3EE]">
// // //                     <ArrowUpRight className="size-3.5" />
// // //                   </span>

// // //                   <div className="absolute inset-x-3.5 bottom-3.5">
// // //                     <h3 className="font-poppins text-sm font-bold text-[#FFFFFF]">
// // //                       {item.title}
// // //                     </h3>
// // //                     <p className="mt-1 line-clamp-2 text-xs leading-snug text-[#FFFFFF]/80">
// // //                       {item.note}
// // //                     </p>
// // //                   </div>
// // //                 </div>
// // //               </button>
// // //             )
// // //           })}
// // //         </div>
// // //       </div>

// // //       {/* Lightbox Preview */}
// // //       {selected && (
// // //         <div
// // //           role="dialog"
// // //           aria-modal="true"
// // //           aria-label={selected.title}
// // //           className="fixed inset-0 z-50 flex items-center justify-center bg-[#060B14]/85 p-4 backdrop-blur-xs"
// // //           onClick={() => setSelected(null)}
// // //         >
// // //           <div
// // //             className="relative w-full max-w-lg overflow-hidden rounded-2xl border border-[#FFFFFF]/15 bg-[#251896] text-[#FFFFFF] shadow-2xl"
// // //             onClick={(e) => e.stopPropagation()}
// // //           >
// // //             <div className="relative aspect-3/4 max-h-[72vh] w-full overflow-hidden bg-[#060B14]">
// // //               {!broken[selected.id] ? (
// // //                 <img
// // //                   src={selected.src}
// // //                   alt={selected.alt}
// // //                   className="h-full w-full object-cover object-top"
// // //                 />
// // //               ) : (
// // //                 <div className="flex h-full w-full items-center justify-center p-8 text-center font-mono text-xs text-[#FFFFFF]/75">
// // //                   Image not found at {selected.src}
// // //                 </div>
// // //               )}

// // //               <button
// // //                 type="button"
// // //                 onClick={() => setSelected(null)}
// // //                 aria-label="Close preview"
// // //                 className="absolute right-3.5 top-3.5 inline-flex h-9 w-9 cursor-pointer items-center justify-center rounded-lg bg-[#FFFFFF] text-[#251896] transition hover:bg-[#C81E3A] hover:text-[#FFFFFF]"
// // //               >
// // //                 <X className="size-4" />
// // //               </button>
// // //             </div>

// // //             <div className="flex items-start justify-between gap-4 p-5">
// // //               <div>
// // //                 <span className="inline-block rounded bg-[#C81E3A] px-2 py-0.5 font-mono text-[10px] font-bold uppercase text-[#FFFFFF]">
// // //                   {selected.tag}
// // //                 </span>
// // //                 <h3 className="mt-2 font-poppins text-lg font-bold">
// // //                   {selected.title}
// // //                 </h3>
// // //                 <p className="mt-1 text-sm text-[#FFFFFF]/80">{selected.note}</p>
// // //               </div>
// // //             </div>
// // //           </div>
// // //         </div>
// // //       )}
// // //     </section>
// // //   )
// // // }