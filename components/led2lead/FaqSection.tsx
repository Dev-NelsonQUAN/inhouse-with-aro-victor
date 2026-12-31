'use client'

import React, { useState } from 'react'
import { ChevronDown } from 'lucide-react'

const FAQ_ITEMS = [
  {
    question: 'How do the weekly calls work?',
    answer:
      'We hold consistent weekly calls to keep everyone aligned on the same page, walk through key steps together, answer questions, and maintain steady momentum without treating this as a one-time event.',
  },
  {
    question: 'Do I have to attend a single event to be part of it?',
    answer:
      'No. While our past gathering anchored the launch, the 52-week alignment calls and check-ins are designed to keep people connected and moving together consistently into 2027.',
  },
  {
    question: 'How much does it cost to register?',
    answer:
      'Joining the community and onboarding is free. Once you register, you get confirmation details and weekly call updates sent directly to your email.',
  },
  {
    question: 'Who is this for?',
    answer:
      'Anyone looking to grow in leadership, stay accountable, and move forward with a focused group rather than going it alone.',
  },
]

export function Led2LeadFaqSection() {
  const [openIndex, setOpenIndex] = useState<number | null>(0)

  return (
    <section
      id="faq"
      className="border-t border-[#251896]/15 bg-[#FFFFFF] px-4 py-14 sm:px-8 md:py-20 lg:px-12"
    >
      <div className="mx-auto max-w-4xl">
        <div className="text-center">
          <span className="inline-block rounded-full border border-[#251896]/20 bg-[#251896]/5 px-3.5 py-1 font-mono text-xs font-bold uppercase tracking-wider text-[#251896]">
            FAQs
          </span>
          <h2 className="mt-4 text-3xl font-black uppercase tracking-tight text-[#251896] sm:text-4xl">
            Common <span className="text-[#C81E3A]">Questions</span>
          </h2>
        </div>

        <div className="mt-10 space-y-3">
          {FAQ_ITEMS.map((item, idx) => {
            const isOpen = openIndex === idx
            return (
              <div
                key={item.question}
                className="overflow-hidden rounded-2xl border border-[#251896]/15 bg-[#FFFFFF] transition hover:border-[#22D3EE]"
              >
                <button
                  type="button"
                  onClick={() => setOpenIndex(isOpen ? null : idx)}
                  aria-expanded={isOpen}
                  className="flex w-full cursor-pointer items-center justify-between gap-4 px-6 py-4 text-left font-bold text-[#251896] transition hover:bg-[#251896]/5"
                >
                  <span className="text-sm sm:text-base">{item.question}</span>
                  <ChevronDown
                    className={`size-5 shrink-0 text-[#C81E3A] transition-transform ${
                      isOpen ? 'rotate-180' : ''
                    }`}
                  />
                </button>

                {isOpen && (
                  <div
                    style={{
                      fontFamily:
                        "var(--font-jakarta), 'Plus Jakarta Sans', sans-serif",
                    }}
                    className="border-t border-[#251896]/10 px-6 py-4 text-sm leading-relaxed text-[#251896]/80"
                  >
                    {item.answer}
                  </div>
                )}
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}

// 'use client'

// import React, { useState } from 'react'
// import { ChevronDown } from 'lucide-react'

// const FAQ_ITEMS = [
//   {
//     question: 'How do the weekly calls work?',
//     answer:
//       'We hold consistent weekly calls to keep everyone aligned on the same page, walk through key steps together, answer questions, and maintain steady momentum without treating this as a one-time event.',
//   },
//   {
//     question: 'Do I have to attend a single event to be part of it?',
//     answer:
//       'No. While Friday, December 18, 2026 at 10:00 PM at 231 Herbert Macaulay Way, Alagomeji, Yaba, Lagos is a key gathering, the weekly calls are designed to keep people connected and moving together consistently.',
//   },
//   {
//     question: 'How much does it cost to register?',
//     answer:
//       'Claiming a pass is free. Once you register, you get confirmation details and updates sent directly to your email.',
//   },
//   {
//     question: 'Who is this for?',
//     answer:
//       'Anyone looking to grow in leadership, stay accountable, and move forward with a focused group rather than going it alone.',
//   },
// ]

// export function Led2LeadFaqSection() {
//   const [openIndex, setOpenIndex] = useState<number | null>(0)

//   return (
//     <section
//       id="faq"
//       className="border-t border-[#DBEAFE] bg-[#EFF6FF]/45 px-6 py-16 sm:px-10 md:py-24"
//     >
//       <div className="mx-auto max-w-4xl">
//         <div className="text-center">
//           <span className="inline-block rounded-full border border-[#1D4ED8]/20 bg-white px-3.5 py-1 font-mono text-xs font-bold uppercase tracking-wider text-[#1D4ED8]">
//             FAQs
//           </span>
//           <h2 className="mt-4 text-3xl font-black uppercase tracking-tight text-[#0F294A] sm:text-4xl">
//             Common Questions
//           </h2>
//         </div>

//         <div className="mt-10 space-y-3">
//           {FAQ_ITEMS.map((item, idx) => {
//             const isOpen = openIndex === idx
//             return (
//               <div
//                 key={item.question}
//                 className="overflow-hidden rounded-2xl border border-[#DBEAFE] bg-white"
//               >
//                 <button
//                   type="button"
//                   onClick={() => setOpenIndex(isOpen ? null : idx)}
//                   className="flex w-full cursor-pointer items-center justify-between gap-4 px-6 py-4 text-left font-bold text-[#0F294A] transition hover:bg-[#EFF6FF]/50"
//                 >
//                   <span className="text-sm sm:text-base">{item.question}</span>
//                   <ChevronDown
//                     className={`size-5 shrink-0 text-[#1D4ED8] transition-transform ${
//                       isOpen ? 'rotate-180' : ''
//                     }`}
//                   />
//                 </button>

//                 {isOpen && (
//                   <div
//                     style={{
//                       fontFamily:
//                         "var(--font-jakarta), 'Plus Jakarta Sans', sans-serif",
//                     }}
//                     className="border-t border-[#EFF6FF] px-6 py-4 text-sm leading-relaxed text-[#475569]"
//                   >
//                     {item.answer}
//                   </div>
//                 )}
//               </div>
//             )
//           })}
//         </div>
//       </div>
//     </section>
//   )
// }