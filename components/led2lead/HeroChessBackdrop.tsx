'use client'

import React, { useState } from 'react'

export function HeroChessBackdrop() {
  const [imgSrc, setImgSrc] = useState('/realAroVictor.avif')

  return (
    <div className="relative flex items-end justify-center lg:col-span-5">
      <div className="relative flex h-90 w-full max-w-85 items-end justify-center sm:h-115 sm:max-w-108 md:h-112 md:max-w-118 lg:h-155 lg:max-w-135">
        {/* Aro Victor Foreground Portrait */}
        <div className="relative bottom-5 z-10 flex h-76 w-66 items-end justify-center sm:h-98 sm:w-86 md:h-108 md:w-96 lg:bottom-14 lg:h-144 lg:w-114">
          <img
            src={imgSrc}
            alt="Aro Victor"
            className="h-full w-full object-contain object-bottom drop-shadow-2xl"
            onError={() => {
              setImgSrc('/aroVictor.jpg')
            }}
          />
        </div>
      </div>
    </div>
  )
}



// 'use client'

// import React, { useState } from 'react'

// function SlantedKingSculpture() {
//   return (
//     <svg
//       viewBox="0 0 360 640"
//       fill="none"
//       xmlns="http://www.w3.org/2000/svg"
//       aria-hidden="true"
//       className="h-full w-full overflow-visible drop-shadow-[0_24px_38px_rgba(15,41,74,0.22)]"
//     >
//       <defs>
//         <linearGradient id="kingBodyGrad" x1="75" y1="40" x2="285" y2="610" gradientUnits="userSpaceOnUse">
//           <stop offset="0%" stopColor="#3B82F6" />
//           <stop offset="28%" stopColor="#1D4ED8" />
//           <stop offset="68%" stopColor="#0F294A" />
//           <stop offset="100%" stopColor="#061224" />
//         </linearGradient>

//         <linearGradient id="kingCollarGrad" x1="65" y1="0" x2="295" y2="0" gradientUnits="userSpaceOnUse">
//           <stop offset="0%" stopColor="#0B2244" />
//           <stop offset="28%" stopColor="#60A5FA" />
//           <stop offset="50%" stopColor="#DBEAFE" />
//           <stop offset="72%" stopColor="#1D4ED8" />
//           <stop offset="100%" stopColor="#07152B" />
//         </linearGradient>

//         <linearGradient id="kingGlossStreak" x1="0" y1="80" x2="0" y2="560" gradientUnits="userSpaceOnUse">
//           <stop offset="0%" stopColor="#FFFFFF" stopOpacity="0.65" />
//           <stop offset="50%" stopColor="#93C5FD" stopOpacity="0.28" />
//           <stop offset="100%" stopColor="#FFFFFF" stopOpacity="0.45" />
//         </linearGradient>
//       </defs>

//       {/* 1. Maltese Cross Finial */}
//       <path
//         d="M172 16C172 11.5 175.5 8 180 8C184.5 8 188 11.5 188 16L191 28L205 24C209.5 23 213 26.5 213 31V45C213 49.5 209.5 53 205 52L191 48L189 62H171L169 48L155 52C150.5 53 147 49.5 147 45V31C147 26.5 150.5 23 155 24L169 28L172 16Z"
//         fill="url(#kingBodyGrad)"
//       />
//       <circle cx="177" cy="36" r="5" fill="#93C5FD" fillOpacity="0.55" />

//       {/* 2. Finial Orb & Dome Cap */}
//       <ellipse cx="180" cy="68" rx="14" ry="9" fill="url(#kingCollarGrad)" />
//       <path
//         d="M144 82C144 74 160 70 180 70C200 70 216 74 216 82L222 88H138L144 82Z"
//         fill="url(#kingCollarGrad)"
//       />

//       {/* 3. Flared King Crown Cup */}
//       <path
//         d="M114 94C114 87 143 84 180 84C217 84 246 87 246 94L224 176H136L114 94Z"
//         fill="url(#kingBodyGrad)"
//       />
//       <ellipse cx="180" cy="93" rx="64" ry="6" fill="url(#kingCollarGrad)" />
//       <path
//         d="M150 98L161 172H171L164 98H150Z"
//         fill="url(#kingGlossStreak)"
//       />

//       {/* 4. Upper Collar Band & Double Torus Rings */}
//       <rect x="128" y="176" width="104" height="14" rx="7" fill="url(#kingCollarGrad)" />
//       <rect x="122" y="191" width="116" height="13" rx="6.5" fill="url(#kingBodyGrad)" />
//       <rect x="110" y="205" width="140" height="18" rx="9" fill="url(#kingCollarGrad)" />
//       <rect x="126" y="224" width="108" height="10" rx="5" fill="#0B2244" />

//       {/* 5. Concave Curved Stem / Waist */}
//       <path
//         d="M138 234H222C219 315 227 398 248 476H112C133 398 141 315 138 234Z"
//         fill="url(#kingBodyGrad)"
//       />
//       <path
//         d="M161 240H174C172 318 175 398 183 472H164C159 398 159 318 161 240Z"
//         fill="url(#kingGlossStreak)"
//       />

//       {/* 6. Tiered Circular Pedestal Base */}
//       <rect x="100" y="476" width="160" height="16" rx="8" fill="url(#kingCollarGrad)" />
//       <path
//         d="M94 492H266L282 522H78L94 492Z"
//         fill="url(#kingBodyGrad)"
//       />
//       <rect x="66" y="520" width="228" height="26" rx="13" fill="url(#kingCollarGrad)" />
//       <path
//         d="M64 546H296L302 574C302 583 248 590 180 590C112 590 58 583 58 574L64 546Z"
//         fill="url(#kingBodyGrad)"
//       />
//       <ellipse cx="180" cy="574" rx="118" ry="6" fill="#60A5FA" fillOpacity="0.35" />
//     </svg>
//   )
// }

// export function HeroChessBackdrop() {
//   const [imgSrc, setImgSrc] = useState('/realAroVictor.avif')

//   return (
//     <div className="relative flex items-end justify-center lg:col-span-5">
//       <div className="relative flex h-90 w-full max-w-85 items-end justify-center sm:h-115 sm:max-w-108 md:h-112 md:max-w-118 lg:h-155 lg:max-w-135">
//         {/* Single Large Slanted Blue King Chess Piece Positioned on the Right Side */}
//         <div
//           aria-hidden="true"
//           className="pointer-events-none absolute bottom-4 left-1/2 z-0 h-82 w-52 -translate-x-[16%] rotate-14 origin-bottom select-none transition-transform duration-500 sm:bottom-6 sm:h-106 sm:w-66 md:h-112 md:w-70 lg:bottom-12 lg:h-148 lg:w-90 lg:-translate-x-[12%]"
//         >
//           <SlantedKingSculpture />
//         </div>

//         {/* Aro Victor Foreground Portrait */}
//         <div className="relative bottom-5 z-10 flex h-76 w-66 items-end justify-center sm:h-98 sm:w-86 md:h-108 md:w-96 lg:bottom-14 lg:h-144 lg:w-114">
//           <img
//             src={imgSrc}
//             alt="Aro Victor"
//             className="h-full w-full object-contain object-bottom drop-shadow-2xl"
//             onError={() => {
//               setImgSrc('/aroVictor.jpg')
//             }}
//           />
//         </div>
//       </div>
//     </div>
//   )
// }

// // 'use client'

// // import React, { useState } from 'react'

// // function SlantedKingSculpture() {
// //   return (
// //     <svg
// //       viewBox="0 0 360 640"
// //       fill="none"
// //       xmlns="http://www.w3.org/2000/svg"
// //       aria-hidden="true"
// //       className="h-full w-full overflow-visible drop-shadow-[0_24px_38px_rgba(15,41,74,0.22)]"
// //     >
// //       <defs>
// //         {/* Main glossy royal-to-navy body gradient */}
// //         <linearGradient id="kingBodyGrad" x1="75" y1="40" x2="285" y2="610" gradientUnits="userSpaceOnUse">
// //           <stop offset="0%" stopColor="#3B82F6" />
// //           <stop offset="28%" stopColor="#1D4ED8" />
// //           <stop offset="68%" stopColor="#0F294A" />
// //           <stop offset="100%" stopColor="#061224" />
// //         </linearGradient>

// //         {/* Rim & collar highlight gradient */}
// //         <linearGradient id="kingCollarGrad" x1="65" y1="0" x2="295" y2="0" gradientUnits="userSpaceOnUse">
// //           <stop offset="0%" stopColor="#0B2244" />
// //           <stop offset="28%" stopColor="#60A5FA" />
// //           <stop offset="50%" stopColor="#DBEAFE" />
// //           <stop offset="72%" stopColor="#1D4ED8" />
// //           <stop offset="100%" stopColor="#07152B" />
// //         </linearGradient>

// //         {/* Vertical glossy reflection streak */}
// //         <linearGradient id="kingGlossStreak" x1="0" y1="80" x2="0" y2="560" gradientUnits="userSpaceOnUse">
// //           <stop offset="0%" stopColor="#FFFFFF" stopOpacity="0.65" />
// //           <stop offset="50%" stopColor="#93C5FD" stopOpacity="0.28" />
// //           <stop offset="100%" stopColor="#FFFFFF" stopOpacity="0.45" />
// //         </linearGradient>
// //       </defs>

// //       {/* 1. Maltese Cross Finial (matches chessjpg_2.jpg top cross) */}
// //       <path
// //         d="M172 16C172 11.5 175.5 8 180 8C184.5 8 188 11.5 188 16L191 28L205 24C209.5 23 213 26.5 213 31V45C213 49.5 209.5 53 205 52L191 48L189 62H171L169 48L155 52C150.5 53 147 49.5 147 45V31C147 26.5 150.5 23 155 24L169 28L172 16Z"
// //         fill="url(#kingBodyGrad)"
// //       />
// //       {/* Cross center highlight */}
// //       <circle cx="177" cy="36" r="5" fill="#93C5FD" fillOpacity="0.55" />

// //       {/* 2. Finial Orb & Dome Cap */}
// //       <ellipse cx="180" cy="68" rx="14" ry="9" fill="url(#kingCollarGrad)" />
// //       <path
// //         d="M144 82C144 74 160 70 180 70C200 70 216 74 216 82L222 88H138L144 82Z"
// //         fill="url(#kingCollarGrad)"
// //       />

// //       {/* 3. Flared King Crown Cup */}
// //       <path
// //         d="M114 94C114 87 143 84 180 84C217 84 246 87 246 94L224 176H136L114 94Z"
// //         fill="url(#kingBodyGrad)"
// //       />
// //       {/* Crown top rim highlight */}
// //       <ellipse cx="180" cy="93" rx="64" ry="6" fill="url(#kingCollarGrad)" />
// //       {/* Crown vertical gloss */}
// //       <path
// //         d="M150 98L161 172H171L164 98H150Z"
// //         fill="url(#kingGlossStreak)"
// //       />

// //       {/* 4. Upper Collar Band & Double Torus Rings */}
// //       <rect x="128" y="176" width="104" height="14" rx="7" fill="url(#kingCollarGrad)" />
// //       <rect x="122" y="191" width="116" height="13" rx="6.5" fill="url(#kingBodyGrad)" />
// //       <rect x="110" y="205" width="140" height="18" rx="9" fill="url(#kingCollarGrad)" />
// //       <rect x="126" y="224" width="108" height="10" rx="5" fill="#0B2244" />

// //       {/* 5. Concave Curved Stem / Waist */}
// //       <path
// //         d="M138 234H222C219 315 227 398 248 476H112C133 398 141 315 138 234Z"
// //         fill="url(#kingBodyGrad)"
// //       />
// //       {/* Stem specular reflection */}
// //       <path
// //         d="M161 240H174C172 318 175 398 183 472H164C159 398 159 318 161 240Z"
// //         fill="url(#kingGlossStreak)"
// //       />

// //       {/* 6. Tiered Circular Pedestal Base */}
// //       <rect x="100" y="476" width="160" height="16" rx="8" fill="url(#kingCollarGrad)" />
// //       <path
// //         d="M94 492H266L282 522H78L94 492Z"
// //         fill="url(#kingBodyGrad)"
// //       />
// //       {/* Thick rounded lower molding */}
// //       <rect x="66" y="520" width="228" height="26" rx="13" fill="url(#kingCollarGrad)" />
// //       {/* Base foot */}
// //       <path
// //         d="M64 546H296L302 574C302 583 248 590 180 590C112 590 58 583 58 574L64 546Z"
// //         fill="url(#kingBodyGrad)"
// //       />
// //       {/* Base rim highlight */}
// //       <ellipse cx="180" cy="574" rx="118" ry="6" fill="#60A5FA" fillOpacity="0.35" />
// //     </svg>
// //   )
// // }

// // export function HeroChessBackdrop() {
// //   const [imgSrc, setImgSrc] = useState('/realAroVictor.avif')

// //   return (
// //     <div className="relative flex items-end justify-center lg:col-span-5">
// //       <div className="relative flex h-90 w-full max-w-85 items-end justify-center sm:h-115 sm:max-w-108 md:h-112 md:max-w-118 lg:h-155 lg:max-w-135">
// //         {/* Single Large Slanted Blue King Chess Piece Behind Aro Victor */}
// //         <div
// //           aria-hidden="true"
// //           className="pointer-events-none absolute bottom-4 left-1/2 z-0 h-82 w-52 -translate-x-[54%] -rotate-14 origin-bottom select-none transition-transform duration-500 sm:bottom-6 sm:h-106 sm:w-66 md:h-112 md:w-70 lg:bottom-12 lg:h-148 lg:w-90"
// //         >
// //           <SlantedKingSculpture />
// //         </div>

// //         {/* Aro Victor Foreground Portrait */}
// //         <div className="relative bottom-5 z-10 flex h-76 w-66 items-end justify-center sm:h-98 sm:w-86 md:h-108 md:w-96 lg:bottom-14 lg:h-144 lg:w-114">
// //           <img
// //             src={imgSrc}
// //             alt="Aro Victor"
// //             className="h-full w-full object-contain object-bottom drop-shadow-2xl"
// //             onError={() => {
// //               setImgSrc('/aroVictor.jpg')
// //             }}
// //           />
// //         </div>
// //       </div>
// //     </div>
// //   )
// // }

// // // 'use client'

// // // import React, { useState } from 'react'

// // // type BackdropMode = 'tilted-chair' | 'framed-board'

// // // interface HeroChessBackdropProps {
// // //   mode?: BackdropMode
// // // }

// // // export function HeroChessBackdrop({
// // //   mode = 'tilted-chair',
// // // }: HeroChessBackdropProps) {
// // //   const [imgSrc, setImgSrc] = useState('/realAroVictor.avif')

// // //   return (
// // //     <div className="relative flex items-end justify-center lg:col-span-5">
// // //       <div className="relative flex h-90 w-full max-w-85 items-end justify-center sm:h-115 sm:max-w-108 md:h-112 md:max-w-118 lg:h-155 lg:max-w-135">
// // //         {/* Tilted Blue & White Chessboard Chair Backdrop Behind Aro Victor */}
// // //         <div
// // //           className={`pointer-events-none absolute z-0 select-none transition-all duration-300 ${
// // //             mode === 'framed-board'
// // //               ? 'inset-x-3 bottom-6 h-76 sm:inset-x-5 sm:bottom-8 sm:h-98 lg:bottom-14 lg:h-132'
// // //               : 'inset-x-0 bottom-5 h-80 sm:bottom-7 sm:h-104 lg:bottom-14 lg:h-140'
// // //           }`}
// // //         >
// // //           <div className="h-full w-full -rotate-6 origin-bottom rounded-3xl border border-[#1D4ED8]/25 bg-linear-to-br from-[#EFF6FF] via-white to-[#DBEAFE] p-3 shadow-xl sm:p-4">
// // //             <svg
// // //               viewBox="0 0 420 520"
// // //               fill="none"
// // //               xmlns="http://www.w3.org/2000/svg"
// // //               aria-hidden="true"
// // //               className="h-full w-full"
// // //             >
// // //               <defs>
// // //                 <linearGradient id="l2lBoardBlue" x1="0" y1="0" x2="1" y2="1">
// // //                   <stop offset="0%" stopColor="#0F294A" />
// // //                   <stop offset="55%" stopColor="#1D4ED8" />
// // //                   <stop offset="100%" stopColor="#3B82F6" />
// // //                 </linearGradient>
// // //                 <linearGradient id="l2lBoardWhite" x1="0" y1="0" x2="0" y2="1">
// // //                   <stop offset="0%" stopColor="#FFFFFF" />
// // //                   <stop offset="100%" stopColor="#EFF6FF" />
// // //                 </linearGradient>
// // //               </defs>

// // //               {/* Tilted Chessboard Backrest (Pure Grid Pattern, Zero Chess Pieces) */}
// // //               <g transform="translate(46, 22) skewY(-4)">
// // //                 <rect
// // //                   x="0"
// // //                   y="0"
// // //                   width="328"
// // //                   height="286"
// // //                   rx="22"
// // //                   fill="url(#l2lBoardWhite)"
// // //                   stroke="#0F294A"
// // //                   strokeWidth="2.5"
// // //                   strokeOpacity="0.2"
// // //                 />

// // //                 {[0, 1, 2, 3].map((row) =>
// // //                   [0, 1, 2, 3].map((col) => {
// // //                     const isBlueSquare = (row + col) % 2 === 1
// // //                     return (
// // //                       <rect
// // //                         key={`${row}-${col}`}
// // //                         x={16 + col * 74}
// // //                         y={16 + row * 63.5}
// // //                         width="74"
// // //                         height="63.5"
// // //                         rx="4"
// // //                         fill={isBlueSquare ? 'url(#l2lBoardBlue)' : '#FFFFFF'}
// // //                         fillOpacity={isBlueSquare ? 0.92 : 0.9}
// // //                         stroke="#1D4ED8"
// // //                         strokeOpacity="0.16"
// // //                         strokeWidth="1"
// // //                       />
// // //                     )
// // //                   })
// // //                 )}
// // //               </g>

// // //               {/* Clean Tilted Chair Frame & Angled Base */}
// // //               <path
// // //                 d="M24 316L396 296L404 352L32 374L24 316Z"
// // //                 fill="url(#l2lBoardBlue)"
// // //               />
// // //               <path
// // //                 d="M40 373L390 351L382 468L48 486L40 373Z"
// // //                 fill="url(#l2lBoardWhite)"
// // //                 stroke="#1D4ED8"
// // //                 strokeOpacity="0.2"
// // //                 strokeWidth="2"
// // //               />

// // //               {/* Subtle Vertical Blue & White Slats Along Lower Chair Base */}
// // //               {[84, 152, 220, 288, 356].map((xPos, idx) => (
// // //                 <rect
// // //                   key={xPos}
// // //                   x={xPos}
// // //                   y={370 - idx * 2}
// // //                   width="14"
// // //                   height="96"
// // //                   rx="7"
// // //                   fill={idx % 2 === 0 ? '#1D4ED8' : '#DBEAFE'}
// // //                   fillOpacity={idx % 2 === 0 ? 0.85 : 0.95}
// // //                 />
// // //               ))}
// // //             </svg>
// // //           </div>
// // //         </div>

// // //         {/* Aro Victor Foreground Portrait */}
// // //         <div
// // //           className={`relative z-10 flex items-end justify-center transition-all duration-300 ${
// // //             mode === 'framed-board'
// // //               ? 'bottom-9 h-70 w-58 sm:bottom-11 sm:h-90 sm:w-76 lg:bottom-17 lg:h-122 lg:w-98'
// // //               : 'bottom-5 h-76 w-66 sm:h-98 sm:w-86 md:h-108 md:w-96 lg:bottom-14 lg:h-144 lg:w-114'
// // //           }`}
// // //         >
// // //           <img
// // //             src={imgSrc}
// // //             alt="Aro Victor"
// // //             className="h-full w-full object-contain object-bottom drop-shadow-2xl"
// // //             onError={() => {
// // //               setImgSrc('/aroVictor.jpg')
// // //             }}
// // //           />
// // //         </div>
// // //       </div>
// // //     </div>
// // //   )
// // // }


// // // // 'use client'

// // // // import React, { useState } from 'react'

// // // // type BackdropMode = 'tilted-chair' | 'framed-board'

// // // // interface HeroChessBackdropProps {
// // // //   mode?: BackdropMode
// // // // }

// // // // export function HeroChessBackdrop({
// // // //   mode = 'tilted-chair',
// // // // }: HeroChessBackdropProps) {
// // // //   const [imgSrc, setImgSrc] = useState('/realAroVictor.avif')

// // // //   return (
// // // //     <div className="relative flex items-end justify-center lg:col-span-5">
// // // //       <div className="relative flex h-90 w-full max-w-85 items-end justify-center sm:h-115 sm:max-w-108 md:h-112 md:max-w-118 lg:h-155 lg:max-w-135">
// // // //         {/* Tilted Blue & White Chessboard Chair Backdrop Behind Aro Victor */}
// // // //         <div
// // // //           className={`pointer-events-none absolute z-0 select-none transition-all duration-300 ${
// // // //             mode === 'framed-board'
// // // //               ? 'inset-x-3 bottom-6 h-76 sm:inset-x-5 sm:bottom-8 sm:h-98 lg:bottom-14 lg:h-132'
// // // //               : 'inset-x-0 bottom-5 h-80 sm:bottom-7 sm:h-104 lg:bottom-14 lg:h-140'
// // // //           }`}
// // // //         >
// // // //           <div className="h-full w-full -rotate-6 origin-bottom rounded-3xl border border-[#1D4ED8]/25 bg-linear-to-br from-[#EFF6FF] via-white to-[#DBEAFE] p-3 shadow-xl sm:p-4">
// // // //             <svg
// // // //               viewBox="0 0 420 520"
// // // //               fill="none"
// // // //               xmlns="http://www.w3.org/2000/svg"
// // // //               aria-hidden="true"
// // // //               className="h-full w-full"
// // // //             >
// // // //               <defs>
// // // //                 <linearGradient id="l2lBoardBlue" x1="0" y1="0" x2="1" y2="1">
// // // //                   <stop offset="0%" stopColor="#0F294A" />
// // // //                   <stop offset="55%" stopColor="#1D4ED8" />
// // // //                   <stop offset="100%" stopColor="#3B82F6" />
// // // //                 </linearGradient>
// // // //                 <linearGradient id="l2lBoardWhite" x1="0" y1="0" x2="0" y2="1">
// // // //                   <stop offset="0%" stopColor="#FFFFFF" />
// // // //                   <stop offset="100%" stopColor="#EFF6FF" />
// // // //                 </linearGradient>
// // // //               </defs>

// // // //               {/* Tilted Chessboard Backrest (Pure Grid Pattern, Zero Chess Pieces) */}
// // // //               <g transform="translate(46, 22) skewY(-4)">
// // // //                 <rect
// // // //                   x="0"
// // // //                   y="0"
// // // //                   width="328"
// // // //                   height="286"
// // // //                   rx="22"
// // // //                   fill="url(#l2lBoardWhite)"
// // // //                   stroke="#0F294A"
// // // //                   strokeWidth="2.5"
// // // //                   strokeOpacity="0.2"
// // // //                 />

// // // //                 {[0, 1, 2, 3].map((row) =>
// // // //                   [0, 1, 2, 3].map((col) => {
// // // //                     const isBlueSquare = (row + col) % 2 === 1
// // // //                     return (
// // // //                       <rect
// // // //                         key={`${row}-${col}`}
// // // //                         x={16 + col * 74}
// // // //                         y={16 + row * 63.5}
// // // //                         width="74"
// // // //                         height="63.5"
// // // //                         rx="4"
// // // //                         fill={isBlueSquare ? 'url(#l2lBoardBlue)' : '#FFFFFF'}
// // // //                         fillOpacity={isBlueSquare ? 0.92 : 0.9}
// // // //                         stroke="#1D4ED8"
// // // //                         strokeOpacity="0.16"
// // // //                         strokeWidth="1"
// // // //                       />
// // // //                     )
// // // //                   })
// // // //                 )}
// // // //               </g>

// // // //               {/* Clean Tilted Chair Frame & Angled Base */}
// // // //               <path
// // // //                 d="M24 316L396 296L404 352L32 374L24 316Z"
// // // //                 fill="url(#l2lBoardBlue)"
// // // //               />
// // // //               <path
// // // //                 d="M40 373L390 351L382 468L48 486L40 373Z"
// // // //                 fill="url(#l2lBoardWhite)"
// // // //                 stroke="#1D4ED8"
// // // //                 strokeOpacity="0.2"
// // // //                 strokeWidth="2"
// // // //               />

// // // //               {/* Subtle Vertical Blue & White Slats Along Lower Chair Base */}
// // // //               {[84, 152, 220, 288, 356].map((xPos, idx) => (
// // // //                 <rect
// // // //                   key={xPos}
// // // //                   x={xPos}
// // // //                   y={370 - idx * 2}
// // // //                   width="14"
// // // //                   height="96"
// // // //                   rx="7"
// // // //                   fill={idx % 2 === 0 ? '#1D4ED8' : '#DBEAFE'}
// // // //                   fillOpacity={idx % 2 === 0 ? 0.85 : 0.95}
// // // //                 />
// // // //               ))}
// // // //             </svg>
// // // //           </div>
// // // //         </div>

// // // //         {/* Aro Victor Foreground Portrait */}
// // // //         <div
// // // //           className={`relative z-10 flex items-end justify-center transition-all duration-300 ${
// // // //             mode === 'framed-board'
// // // //               ? 'bottom-9 h-70 w-58 sm:bottom-11 sm:h-90 sm:w-76 lg:bottom-17 lg:h-122 lg:w-98'
// // // //               : 'bottom-5 h-76 w-66 sm:h-98 sm:w-86 md:h-108 md:w-96 lg:bottom-14 lg:h-144 lg:w-114'
// // // //           }`}
// // // //         >
// // // //           <img
// // // //             src={imgSrc}
// // // //             alt="Aro Victor"
// // // //             className="h-full w-full object-contain object-bottom drop-shadow-2xl"
// // // //             onError={() => {
// // // //               setImgSrc('/aroVictor.jpg')
// // // //             }}
// // // //           />
// // // //         </div>
// // // //       </div>
// // // //     </div>
// // // //   )
// // // // }

// // // // // 'use client'

// // // // // import React, { useState } from 'react'

// // // // // type BackdropMode = 'tilted-throne' | 'framed-board'

// // // // // interface HeroChessBackdropProps {
// // // // //   mode?: BackdropMode
// // // // // }

// // // // // export function HeroChessBackdrop({
// // // // //   mode = 'tilted-throne',
// // // // // }: HeroChessBackdropProps) {
// // // // //   const [imgSrc, setImgSrc] = useState('/realAroVictor.avif')

// // // // //   return (
// // // // //     <div className="relative flex items-end justify-center lg:col-span-5">
// // // // //       <div className="relative flex h-90 w-full max-w-85 items-end justify-center sm:h-115 sm:max-w-108 md:h-112 md:max-w-118 lg:h-155 lg:max-w-135">
// // // // //         {/* Tilted Chess Chair / Throne Behind Aro Victor's Back */}
// // // // //         <div
// // // // //           className={`pointer-events-none absolute z-0 select-none transition-all duration-300 ${
// // // // //             mode === 'framed-board'
// // // // //               ? 'inset-x-3 bottom-6 h-76 sm:inset-x-5 sm:bottom-8 sm:h-98 lg:bottom-14 lg:h-132'
// // // // //               : 'inset-x-0 bottom-5 h-80 sm:bottom-7 sm:h-104 lg:bottom-14 lg:h-140'
// // // // //           }`}
// // // // //         >
// // // // //           <div className="h-full w-full -rotate-6 origin-bottom rounded-3xl border-2 border-[#1D4ED8]/25 bg-linear-to-br from-[#EFF6FF] via-white to-[#DBEAFE] p-3 shadow-xl sm:p-4">
// // // // //             <svg
// // // // //               viewBox="0 0 420 520"
// // // // //               fill="none"
// // // // //               xmlns="http://www.w3.org/2000/svg"
// // // // //               aria-hidden="true"
// // // // //               className="h-full w-full"
// // // // //             >
// // // // //               <defs>
// // // // //                 <linearGradient id="l2lChairNavy" x1="0" y1="0" x2="1" y2="1">
// // // // //                   <stop offset="0%" stopColor="#0F294A" />
// // // // //                   <stop offset="55%" stopColor="#1D4ED8" />
// // // // //                   <stop offset="100%" stopColor="#60A5FA" />
// // // // //                 </linearGradient>
// // // // //                 <linearGradient id="l2lChairIce" x1="0" y1="0" x2="0" y2="1">
// // // // //                   <stop offset="0%" stopColor="#FFFFFF" />
// // // // //                   <stop offset="100%" stopColor="#DBEAFE" />
// // // // //                 </linearGradient>
// // // // //               </defs>

// // // // //               {/* Tilted Chessboard Backrest Grid */}
// // // // //               <g transform="translate(52, 24) skewY(-4)">
// // // // //                 <rect
// // // // //                   x="0"
// // // // //                   y="0"
// // // // //                   width="316"
// // // // //                   height="280"
// // // // //                   rx="20"
// // // // //                   fill="url(#l2lChairIce)"
// // // // //                   stroke="#0F294A"
// // // // //                   strokeWidth="3"
// // // // //                 />
// // // // //                 {/* 4x4 Chess Squares on Backrest */}
// // // // //                 {[0, 1, 2, 3].map((row) =>
// // // // //                   [0, 1, 2, 3].map((col) => {
// // // // //                     const isDark = (row + col) % 2 === 1
// // // // //                     return (
// // // // //                       <rect
// // // // //                         key={`${row}-${col}`}
// // // // //                         x={18 + col * 70}
// // // // //                         y={18 + row * 61}
// // // // //                         width="70"
// // // // //                         height="61"
// // // // //                         fill={isDark ? 'url(#l2lChairNavy)' : '#FFFFFF'}
// // // // //                         fillOpacity={isDark ? 0.92 : 0.75}
// // // // //                         stroke="#1D4ED8"
// // // // //                         strokeOpacity="0.2"
// // // // //                         strokeWidth="1"
// // // // //                       />
// // // // //                     )
// // // // //                   })
// // // // //                 )}
// // // // //               </g>

// // // // //               {/* Left & Right Chess-Finial Throne Posts */}
// // // // //               <g fill="url(#l2lChairNavy)" stroke="#0F294A" strokeWidth="2.5">
// // // // //                 <circle cx="46" cy="22" r="11" />
// // // // //                 <rect x="34" y="33" width="24" height="330" rx="10" />
// // // // //                 <circle cx="374" cy="22" r="11" />
// // // // //                 <rect x="362" y="33" width="24" height="330" rx="10" />
// // // // //               </g>

// // // // //               {/* Angled Throne Seat & Chess-Column Base */}
// // // // //               <path
// // // // //                 d="M18 332L402 312L410 368L26 392L18 332Z"
// // // // //                 fill="url(#l2lChairNavy)"
// // // // //                 stroke="#0F294A"
// // // // //                 strokeWidth="3"
// // // // //               />
// // // // //               <path
// // // // //                 d="M34 391L398 367L390 468L42 486L34 391Z"
// // // // //                 fill="url(#l2lChairIce)"
// // // // //                 stroke="#0F294A"
// // // // //                 strokeWidth="3"
// // // // //               />
// // // // //               {/* Turned Chess Spindles Under Seat */}
// // // // //               {[75, 145, 215, 285, 355].map((xPos, idx) => (
// // // // //                 <rect
// // // // //                   key={xPos}
// // // // //                   x={xPos}
// // // // //                   y={386 - idx * 2}
// // // // //                   width="18"
// // // // //                   height="86"
// // // // //                   rx="8"
// // // // //                   fill={idx % 2 === 0 ? '#1D4ED8' : '#0F294A'}
// // // // //                 />
// // // // //               ))}
// // // // //             </svg>
// // // // //           </div>
// // // // //         </div>

// // // // //         {/* Aro Victor Foreground Portrait */}
// // // // //         <div
// // // // //           className={`relative z-10 flex items-end justify-center transition-all duration-300 ${
// // // // //             mode === 'framed-board'
// // // // //               ? 'bottom-9 h-70 w-58 sm:bottom-11 sm:h-90 sm:w-76 lg:bottom-17 lg:h-122 lg:w-98'
// // // // //               : 'bottom-5 h-76 w-66 sm:h-98 sm:w-86 md:h-108 md:w-96 lg:bottom-14 lg:h-144 lg:w-114'
// // // // //           }`}
// // // // //         >
// // // // //           <img
// // // // //             src={imgSrc}
// // // // //             alt="Aro Victor"
// // // // //             className="h-full w-full object-contain object-bottom drop-shadow-2xl"
// // // // //             onError={() => {
// // // // //               setImgSrc('/aroVictor.jpg')
// // // // //             }}
// // // // //           />
// // // // //         </div>
// // // // //       </div>
// // // // //     </div>
// // // // //   )
// // // // // }

// // // // // // 'use client'

// // // // // // import React, { useState } from 'react'

// // // // // // type PieceKind = 'pawn' | 'rook' | 'bishop' | 'queen' | 'king'

// // // // // // interface ChessPieceItem {
// // // // // //   id: string
// // // // // //   kind: PieceKind
// // // // // //   widthClass: string
// // // // // //   heightClass: string
// // // // // //   offsetClass: string
// // // // // //   fillStart: string
// // // // // //   fillMid: string
// // // // // //   fillEnd: string
// // // // // //   strokeColor: string
// // // // // // }

// // // // // // const CHESS_FORMATION: ChessPieceItem[] = [
// // // // // //   {
// // // // // //     id: 'far-left-pawn',
// // // // // //     kind: 'pawn',
// // // // // //     widthClass: 'w-11 sm:w-14 md:w-16 lg:w-18',
// // // // // //     heightClass: 'h-34 sm:h-42 md:h-46 lg:h-56',
// // // // // //     offsetClass: 'translate-y-4',
// // // // // //     fillStart: '#DBEAFE',
// // // // // //     fillMid: '#3B82F6',
// // // // // //     fillEnd: '#0F294A',
// // // // // //     strokeColor: '#FFFFFF',
// // // // // //   },
// // // // // //   {
// // // // // //     id: 'left-rook',
// // // // // //     kind: 'rook',
// // // // // //     widthClass: 'w-12 sm:w-16 md:w-18 lg:w-20',
// // // // // //     heightClass: 'h-42 sm:h-52 md:h-58 lg:h-70',
// // // // // //     offsetClass: 'translate-y-2',
// // // // // //     fillStart: '#93C5FD',
// // // // // //     fillMid: '#2563EB',
// // // // // //     fillEnd: '#0F294A',
// // // // // //     strokeColor: '#EFF6FF',
// // // // // //   },
// // // // // //   {
// // // // // //     id: 'left-bishop',
// // // // // //     kind: 'bishop',
// // // // // //     widthClass: 'w-13 sm:w-17 md:w-20 lg:w-22',
// // // // // //     heightClass: 'h-50 sm:h-64 md:h-70 lg:h-86',
// // // // // //     offsetClass: 'translate-y-1',
// // // // // //     fillStart: '#60A5FA',
// // // // // //     fillMid: '#1D4ED8',
// // // // // //     fillEnd: '#07152B',
// // // // // //     strokeColor: '#FFFFFF',
// // // // // //   },
// // // // // //   {
// // // // // //     id: 'left-queen',
// // // // // //     kind: 'queen',
// // // // // //     widthClass: 'w-14 sm:w-19 md:w-22 lg:w-24',
// // // // // //     heightClass: 'h-58 sm:h-74 md:h-82 lg:h-100',
// // // // // //     offsetClass: 'translate-y-0',
// // // // // //     fillStart: '#93C5FD',
// // // // // //     fillMid: '#1E40AF',
// // // // // //     fillEnd: '#07152B',
// // // // // //     strokeColor: '#FFFFFF',
// // // // // //   },
// // // // // //   {
// // // // // //     id: 'center-king',
// // // // // //     kind: 'king',
// // // // // //     widthClass: 'w-16 sm:w-22 md:w-24 lg:w-28',
// // // // // //     heightClass: 'h-68 sm:h-88 md:h-96 lg:h-118',
// // // // // //     offsetClass: '-translate-y-1',
// // // // // //     fillStart: '#FFFFFF',
// // // // // //     fillMid: '#1D4ED8',
// // // // // //     fillEnd: '#07152B',
// // // // // //     strokeColor: '#DBEAFE',
// // // // // //   },
// // // // // //   {
// // // // // //     id: 'right-queen',
// // // // // //     kind: 'queen',
// // // // // //     widthClass: 'w-14 sm:w-19 md:w-22 lg:w-24',
// // // // // //     heightClass: 'h-58 sm:h-74 md:h-82 lg:h-100',
// // // // // //     offsetClass: 'translate-y-0',
// // // // // //     fillStart: '#93C5FD',
// // // // // //     fillMid: '#1E40AF',
// // // // // //     fillEnd: '#07152B',
// // // // // //     strokeColor: '#FFFFFF',
// // // // // //   },
// // // // // //   {
// // // // // //     id: 'right-bishop',
// // // // // //     kind: 'bishop',
// // // // // //     widthClass: 'w-13 sm:w-17 md:w-20 lg:w-22',
// // // // // //     heightClass: 'h-50 sm:h-64 md:h-70 lg:h-86',
// // // // // //     offsetClass: 'translate-y-1',
// // // // // //     fillStart: '#60A5FA',
// // // // // //     fillMid: '#1D4ED8',
// // // // // //     fillEnd: '#07152B',
// // // // // //     strokeColor: '#FFFFFF',
// // // // // //   },
// // // // // //   {
// // // // // //     id: 'right-rook',
// // // // // //     kind: 'rook',
// // // // // //     widthClass: 'w-12 sm:w-16 md:w-18 lg:w-20',
// // // // // //     heightClass: 'h-42 sm:h-52 md:h-58 lg:h-70',
// // // // // //     offsetClass: 'translate-y-2',
// // // // // //     fillStart: '#93C5FD',
// // // // // //     fillMid: '#2563EB',
// // // // // //     fillEnd: '#0F294A',
// // // // // //     strokeColor: '#EFF6FF',
// // // // // //   },
// // // // // //   {
// // // // // //     id: 'far-right-pawn',
// // // // // //     kind: 'pawn',
// // // // // //     widthClass: 'w-11 sm:w-14 md:w-16 lg:w-18',
// // // // // //     heightClass: 'h-34 sm:h-42 md:h-46 lg:h-56',
// // // // // //     offsetClass: 'translate-y-4',
// // // // // //     fillStart: '#DBEAFE',
// // // // // //     fillMid: '#3B82F6',
// // // // // //     fillEnd: '#0F294A',
// // // // // //     strokeColor: '#FFFFFF',
// // // // // //   },
// // // // // // ]

// // // // // // function StauntonPieceSvg({ piece }: { piece: ChessPieceItem }) {
// // // // // //   const gradId = `chess-grad-${piece.id}`

// // // // // //   return (
// // // // // //     <svg
// // // // // //       viewBox="0 0 120 220"
// // // // // //       fill="none"
// // // // // //       xmlns="http://www.w3.org/2000/svg"
// // // // // //       aria-hidden="true"
// // // // // //       className="h-full w-full overflow-visible drop-shadow-md"
// // // // // //     >
// // // // // //       <defs>
// // // // // //         <linearGradient id={gradId} x1="60" y1="8" x2="60" y2="214" gradientUnits="userSpaceOnUse">
// // // // // //           <stop offset="0%" stopColor={piece.fillStart} />
// // // // // //           <stop offset="48%" stopColor={piece.fillMid} />
// // // // // //           <stop offset="100%" stopColor={piece.fillEnd} />
// // // // // //         </linearGradient>
// // // // // //       </defs>

// // // // // //       {piece.kind === 'king' && (
// // // // // //         <g stroke={piece.strokeColor} strokeWidth="2.5" strokeLinejoin="round">
// // // // // //           {/* Cross finial */}
// // // // // //           <path
// // // // // //             d="M56 10H64V20H74V28H64V38H56V28H46V20H56V10Z"
// // // // // //             fill={`url(#${gradId})`}
// // // // // //           />
// // // // // //           <circle cx="60" cy="43" r="6" fill={`url(#${gradId})`} />
// // // // // //           {/* King crown flare */}
// // // // // //           <path
// // // // // //             d="M35 49H85L79 74C76 80 69 83 60 83C51 83 44 80 41 74L35 49Z"
// // // // // //             fill={`url(#${gradId})`}
// // // // // //           />
// // // // // //           {/* Double collar */}
// // // // // //           <rect x="31" y="83" width="58" height="9" rx="4.5" fill={`url(#${gradId})`} />
// // // // // //           <rect x="35" y="92" width="50" height="7" rx="3.5" fill={`url(#${gradId})`} />
// // // // // //           {/* Tapered stem */}
// // // // // //           <path
// // // // // //             d="M42 99H78L86 176H34L42 99Z"
// // // // // //             fill={`url(#${gradId})`}
// // // // // //           />
// // // // // //           {/* Pedestal base */}
// // // // // //           <rect x="24" y="176" width="72" height="10" rx="5" fill={`url(#${gradId})`} />
// // // // // //           <path
// // // // // //             d="M16 186H104L110 206C110 210 106 213 101 213H19C14 213 10 210 10 206L16 186Z"
// // // // // //             fill={`url(#${gradId})`}
// // // // // //           />
// // // // // //         </g>
// // // // // //       )}

// // // // // //       {piece.kind === 'queen' && (
// // // // // //         <g stroke={piece.strokeColor} strokeWidth="2.5" strokeLinejoin="round">
// // // // // //           <circle cx="60" cy="24" r="7" fill={`url(#${gradId})`} />
// // // // // //           <circle cx="34" cy="44" r="4.5" fill={`url(#${gradId})`} />
// // // // // //           <circle cx="47" cy="39" r="4.5" fill={`url(#${gradId})`} />
// // // // // //           <circle cx="73" cy="39" r="4.5" fill={`url(#${gradId})`} />
// // // // // //           <circle cx="86" cy="44" r="4.5" fill={`url(#${gradId})`} />
// // // // // //           <path
// // // // // //             d="M34 48L47 74L60 31L73 74L86 48L78 82H42L34 48Z"
// // // // // //             fill={`url(#${gradId})`}
// // // // // //           />
// // // // // //           <rect x="33" y="82" width="54" height="9" rx="4.5" fill={`url(#${gradId})`} />
// // // // // //           <path d="M43 91H77L84 176H36L43 91Z" fill={`url(#${gradId})`} />
// // // // // //           <rect x="25" y="176" width="70" height="10" rx="5" fill={`url(#${gradId})`} />
// // // // // //           <path
// // // // // //             d="M17 186H103L108 206C108 210 104 213 99 213H21C16 213 12 210 12 206L17 186Z"
// // // // // //             fill={`url(#${gradId})`}
// // // // // //           />
// // // // // //         </g>
// // // // // //       )}

// // // // // //       {piece.kind === 'bishop' && (
// // // // // //         <g stroke={piece.strokeColor} strokeWidth="2.5" strokeLinejoin="round">
// // // // // //           <circle cx="60" cy="24" r="6.5" fill={`url(#${gradId})`} />
// // // // // //           <path
// // // // // //             d="M60 31C42 42 36 58 41 77H79C84 58 78 42 60 31Z"
// // // // // //             fill={`url(#${gradId})`}
// // // // // //           />
// // // // // //           <path d="M52 52L68 64" stroke={piece.strokeColor} strokeWidth="2.5" strokeLinecap="round" />
// // // // // //           <rect x="35" y="77" width="50" height="9" rx="4.5" fill={`url(#${gradId})`} />
// // // // // //           <path d="M44 86H76L83 176H37L44 86Z" fill={`url(#${gradId})`} />
// // // // // //           <rect x="26" y="176" width="68" height="10" rx="5" fill={`url(#${gradId})`} />
// // // // // //           <path
// // // // // //             d="M18 186H102L107 206C107 210 103 213 98 213H22C17 213 13 210 13 206L18 186Z"
// // // // // //             fill={`url(#${gradId})`}
// // // // // //           />
// // // // // //         </g>
// // // // // //       )}

// // // // // //       {piece.kind === 'rook' && (
// // // // // //         <g stroke={piece.strokeColor} strokeWidth="2.5" strokeLinejoin="round">
// // // // // //           <path
// // // // // //             d="M32 34H44V44H54V34H66V44H76V34H88V62L80 71H40L32 62V34Z"
// // // // // //             fill={`url(#${gradId})`}
// // // // // //           />
// // // // // //           <rect x="36" y="71" width="48" height="9" rx="4.5" fill={`url(#${gradId})`} />
// // // // // //           <path d="M43 80H77L82 176H38L43 80Z" fill={`url(#${gradId})`} />
// // // // // //           <rect x="26" y="176" width="68" height="10" rx="5" fill={`url(#${gradId})`} />
// // // // // //           <path
// // // // // //             d="M18 186H102L107 206C107 210 103 213 98 213H22C17 213 13 210 13 206L18 186Z"
// // // // // //             fill={`url(#${gradId})`}
// // // // // //           />
// // // // // //         </g>
// // // // // //       )}

// // // // // //       {piece.kind === 'pawn' && (
// // // // // //         <g stroke={piece.strokeColor} strokeWidth="2.5" strokeLinejoin="round">
// // // // // //           <circle cx="60" cy="54" r="19" fill={`url(#${gradId})`} />
// // // // // //           <rect x="39" y="75" width="42" height="9" rx="4.5" fill={`url(#${gradId})`} />
// // // // // //           <path d="M45 84H75L82 176H38L45 84Z" fill={`url(#${gradId})`} />
// // // // // //           <rect x="27" y="176" width="66" height="10" rx="5" fill={`url(#${gradId})`} />
// // // // // //           <path
// // // // // //             d="M19 186H101L106 206C106 210 102 213 97 213H23C18 213 14 210 14 206L19 186Z"
// // // // // //             fill={`url(#${gradId})`}
// // // // // //           />
// // // // // //         </g>
// // // // // //       )}
// // // // // //     </svg>
// // // // // //   )
// // // // // // }

// // // // // // export function HeroChessBackdrop() {
// // // // // //   const [imgSrc, setImgSrc] = useState('/realAroVictor.avif')

// // // // // //   return (
// // // // // //     <div className="relative flex items-end justify-center lg:col-span-5">
// // // // // //       <div className="relative flex h-85 w-full max-w-80 items-end justify-center sm:h-110 sm:max-w-105 md:h-105 md:max-w-115 lg:h-155 lg:max-w-135">
// // // // // //         {/* Stepped Staunton Chess Pieces (King Center + Flank Formation) */}
// // // // // //         <div className="pointer-events-none absolute inset-x-0 bottom-5 z-0 flex select-none items-end justify-center -space-x-2 sm:-space-x-2.5 lg:bottom-14 lg:-space-x-3">
// // // // // //           {CHESS_FORMATION.map((piece) => (
// // // // // //             <div
// // // // // //               key={piece.id}
// // // // // //               className={`relative flex shrink-0 items-end justify-center transition-all duration-300 ${piece.widthClass} ${piece.heightClass} ${piece.offsetClass}`}
// // // // // //             >
// // // // // //               <StauntonPieceSvg piece={piece} />
// // // // // //             </div>
// // // // // //           ))}
// // // // // //         </div>

// // // // // //         {/* Aro Victor Foreground Portrait */}
// // // // // //         <div className="relative bottom-5 z-10 flex h-75 w-65 items-end justify-center sm:h-97.5 sm:w-85 md:h-107.5 md:w-95 lg:bottom-14 lg:h-142.5 lg:w-112.5">
// // // // // //           <img
// // // // // //             src={imgSrc}
// // // // // //             alt="Aro Victor"
// // // // // //             className="h-full w-full object-contain object-bottom drop-shadow-2xl"
// // // // // //             onError={() => {
// // // // // //               setImgSrc('/aroVictor.jpg')
// // // // // //             }}
// // // // // //           />
// // // // // //         </div>
// // // // // //       </div>
// // // // // //     </div>
// // // // // //   )
// // // // // // }

// // // // // // // 'use client'

// // // // // // // import React, { useState } from 'react'
// // // // // // // import { CHESS_COLUMNS } from './types'

// // // // // // // export function HeroChessBackdrop() {
// // // // // // //   const [imgSrc, setImgSrc] = useState('/realAroVictor.avif')

// // // // // // //   return (
// // // // // // //     <div className="relative flex items-end justify-center lg:col-span-5">
// // // // // // //       <div className="relative flex h-85 w-full max-w-80 items-end justify-center sm:h-110 sm:max-w-105 md:h-105 md:max-w-115 lg:h-155 lg:max-w-135">
// // // // // // //         {/* Stepped Chess Columns Behind Aro Victor */}
// // // // // // //         <div className="pointer-events-none absolute inset-x-0 bottom-5 z-0 flex select-none items-end justify-center gap-1.5 sm:gap-2 lg:bottom-14 lg:gap-3">
// // // // // // //           {CHESS_COLUMNS.map((col, i) => {
// // // // // // //             const isCenter = i === 4
// // // // // // //             const isInnerChessSquare = i % 2 === 1
// // // // // // //             return (
// // // // // // //               <div
// // // // // // //                 key={`${col.crown}-${i}`}
// // // // // // //                 className={`relative flex w-5 flex-col justify-between overflow-hidden rounded-t-xl border border-[#1D4ED8]/20 shadow-sm transition-all duration-300 sm:w-7 md:w-8 lg:w-10 ${col.className} ${
// // // // // // //                   isCenter
// // // // // // //                     ? 'bg-linear-to-t from-[#0F294A] via-[#1D4ED8] to-[#60A5FA]'
// // // // // // //                     : isInnerChessSquare
// // // // // // //                       ? 'bg-linear-to-t from-[#0F294A] via-[#1E40AF] to-[#93C5FD]'
// // // // // // //                       : 'bg-linear-to-t from-[#0B2244] via-[#2563EB] to-[#DBEAFE]'
// // // // // // //                 }`}
// // // // // // //               >
// // // // // // //                 <div className="grid grid-cols-2 border-b border-white/25">
// // // // // // //                   <span className="h-2 bg-white/30" />
// // // // // // //                   <span className="h-2 bg-[#07152B]/25" />
// // // // // // //                 </div>
// // // // // // //                 <span className="mx-auto mb-2 h-1 w-2/3 rounded-full bg-white/30" />
// // // // // // //               </div>
// // // // // // //             )
// // // // // // //           })}
// // // // // // //         </div>

// // // // // // //         {/* Aro Victor Foreground Portrait */}
// // // // // // //         <div className="relative bottom-5 z-10 flex h-75 w-65 items-end justify-center sm:h-97.5 sm:w-85 md:h-107.5 md:w-95 lg:bottom-14 lg:h-142.5 lg:w-112.5">
// // // // // // //           <img
// // // // // // //             src={imgSrc}
// // // // // // //             alt="Aro Victor"
// // // // // // //             className="h-full w-full object-contain object-bottom drop-shadow-2xl"
// // // // // // //             onError={() => {
// // // // // // //               setImgSrc('/aroVictor.jpg')
// // // // // // //             }}
// // // // // // //           />
// // // // // // //         </div>
// // // // // // //       </div>
// // // // // // //     </div>
// // // // // // //   )
// // // // // // // }

// // // // // // // // 'use client'

// // // // // // // // import React, { useState } from 'react'
// // // // // // // // import Image from 'next/image'
// // // // // // // // import { CHESS_COLUMNS } from './types'

// // // // // // // // export function HeroChessBackdrop() {
// // // // // // // //   const [imgSrc, setImgSrc] = useState('/realAroVictor.avif')

// // // // // // // //   return (
// // // // // // // //     <div className="relative flex items-end justify-center lg:col-span-5">
// // // // // // // //       <div className="relative flex h-85 w-full max-w-80 items-end justify-center sm:h-110 sm:max-w-105 md:h-105 md:max-w-115 lg:h-155 lg:max-w-135">
// // // // // // // //         {/* Stepped Chess Columns Behind Aro Victor */}
// // // // // // // //         <div className="pointer-events-none absolute inset-x-0 bottom-5 z-0 flex select-none items-end justify-center gap-1.5 sm:gap-2 lg:bottom-14 lg:gap-3">
// // // // // // // //           {CHESS_COLUMNS.map((col, i) => {
// // // // // // // //             const isCenter = i === 4
// // // // // // // //             const isInnerChessSquare = i % 2 === 1
// // // // // // // //             return (
// // // // // // // //               <div
// // // // // // // //                 key={`${col.crown}-${i}`}
// // // // // // // //                 className={`relative flex w-5 flex-col justify-between overflow-hidden rounded-t-xl border border-[#1D4ED8]/20 shadow-sm transition-all duration-300 sm:w-7 md:w-8 lg:w-10 ${col.className} ${
// // // // // // // //                   isCenter
// // // // // // // //                     ? 'bg-linear-to-t from-[#0F294A] via-[#1D4ED8] to-[#60A5FA]'
// // // // // // // //                     : isInnerChessSquare
// // // // // // // //                       ? 'bg-linear-to-t from-[#0F294A] via-[#1E40AF] to-[#93C5FD]'
// // // // // // // //                       : 'bg-linear-to-t from-[#0B2244] via-[#2563EB] to-[#DBEAFE]'
// // // // // // // //                 }`}
// // // // // // // //               >
// // // // // // // //                 <div className="grid grid-cols-2 border-b border-white/25">
// // // // // // // //                   <span className="h-2 bg-white/30" />
// // // // // // // //                   <span className="h-2 bg-[#07152B]/25" />
// // // // // // // //                 </div>
// // // // // // // //                 <span className="mx-auto mb-2 h-1 w-2/3 rounded-full bg-white/30" />
// // // // // // // //               </div>
// // // // // // // //             )
// // // // // // // //           })}
// // // // // // // //         </div>

// // // // // // // //         {/* Aro Victor Foreground Portrait */}
// // // // // // // //         <div className="relative bottom-5 z-10 flex h-75 w-65 items-end justify-center sm:h-97.5 sm:w-85 md:h-107.5 md:w-95 lg:bottom-14 lg:h-142.5 lg:w-112.5">
// // // // // // // //           <Image
// // // // // // // //             src={imgSrc}
// // // // // // // //             alt="Aro Victor"
// // // // // // // //             fill
// // // // // // // //             priority
// // // // // // // //             sizes="(max-width: 640px) 260px, (max-width: 768px) 340px, (max-width: 1024px) 380px, 450px"
// // // // // // // //             className="object-contain object-bottom drop-shadow-2xl"
// // // // // // // //             onError={() => {
// // // // // // // //               setImgSrc('/aroVictor.jpg')
// // // // // // // //             }}
// // // // // // // //           />
// // // // // // // //         </div>
// // // // // // // //       </div>
// // // // // // // //     </div>
// // // // // // // //   )
// // // // // // // // }