'use client'

import React, { useState } from 'react'
import { ArrowUpRight, CheckCircle2, X } from 'lucide-react'
import { LED2LEAD_WHATSAPP_GROUP, Led2LeadModalSource } from './types'

interface Led2LeadOnboardingModalProps {
  isOpen: boolean
  source?: Led2LeadModalSource | null
  onClose: () => void
  onSubmitLead?: (payload: {
    fullName: string
    phone: string
    email: string
    role: string
    source: Led2LeadModalSource | null
  }) => Promise<void> | void
}

export function Led2LeadOnboardingModal({
  isOpen,
  source = null,
  onClose,
  onSubmitLead,
}: Led2LeadOnboardingModalProps) {
  const [fullName, setFullName] = useState('')
  const [phone, setPhone] = useState('')
  const [email, setEmail] = useState('')
  const [role, setRole] = useState('')
  const [submitting, setSubmitting] = useState(false)
  const [submitted, setSubmitted] = useState(false)
  const [error, setError] = useState<string | null>(null)

  if (!isOpen) return null

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault()
    setError(null)

    if (!fullName.trim() || !phone.trim() || !email.trim()) {
      setError('Please fill in your name, WhatsApp number, and email.')
      return
    }

    try {
      setSubmitting(true)
      if (onSubmitLead) {
        await onSubmitLead({
          fullName: fullName.trim(),
          phone: phone.trim(),
          email: email.trim(),
          role: role.trim(),
          source,
        })
      }
      setSubmitted(true)
    } catch {
      setError('Could not save your details right now. Please try again.')
    } finally {
      setSubmitting(false)
    }
  }

  function handleClose() {
    setSubmitted(false)
    setError(null)
    onClose()
  }

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Join Led2Lead Community"
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#07152B]/80 p-4 backdrop-blur-xs"
      onClick={handleClose}
    >
      <div
        className="relative w-full max-w-lg rounded-3xl border border-[#251896]/15 bg-[#FFFFFF] p-6 font-poppins text-[#251896] shadow-2xl sm:p-8"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Top Row */}
        <div className="mb-5 flex items-center justify-between gap-4">
          <span className="inline-flex items-center gap-2 rounded-full border border-[#251896]/15 bg-[#251896]/5 px-3 py-1 font-mono text-[10px] font-bold uppercase tracking-wider text-[#251896]">
            <span className="h-1.5 w-1.5 rounded-full bg-[#C81E3A]" />
            <span>2027 Community Onboarding</span>
          </span>

          <button
            type="button"
            onClick={handleClose}
            aria-label="Close modal"
            className="inline-flex h-8 w-8 cursor-pointer items-center justify-center rounded-lg border border-[#251896]/15 text-[#251896] transition hover:bg-[#C81E3A] hover:text-[#FFFFFF]"
          >
            <X className="size-4" />
          </button>
        </div>

        {!submitted ? (
          <>
            <h2 className="text-2xl font-black uppercase tracking-tight text-[#251896] sm:text-3xl">
              Led2Lead <span className="text-[#C81E3A]">Community</span>
            </h2>
            <p
              style={{
                fontFamily:
                  "var(--font-jakarta), 'Plus Jakarta Sans', sans-serif",
              }}
              className="mt-2 text-xs leading-relaxed text-[#251896]/75 sm:text-sm"
            >
              Drop your details so we can keep you updated on weekly alignment
              calls and 2027 milestones, then hop straight into the WhatsApp
              group.
            </p>

            <form onSubmit={handleSubmit} className="mt-6 space-y-4">
              <div>
                <label className="mb-1.5 block font-mono text-[10px] font-bold uppercase tracking-wider text-[#251896]">
                  Full Name *
                </label>
                <input
                  type="text"
                  required
                  value={fullName}
                  onChange={(e) => setFullName(e.target.value)}
                  placeholder="Aro Victor"
                  className="w-full rounded-xl border border-[#251896]/20 bg-[#FFFFFF] px-4 py-2.5 text-sm text-[#251896] placeholder:text-[#251896]/40 focus:border-[#22D3EE] focus:outline-none focus:ring-2 focus:ring-[#22D3EE]/30"
                />
              </div>

              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div>
                  <label className="mb-1.5 block font-mono text-[10px] font-bold uppercase tracking-wider text-[#251896]">
                    WhatsApp Phone *
                  </label>
                  <input
                    type="tel"
                    required
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    placeholder="+234..."
                    className="w-full rounded-xl border border-[#251896]/20 bg-[#FFFFFF] px-4 py-2.5 text-sm text-[#251896] placeholder:text-[#251896]/40 focus:border-[#22D3EE] focus:outline-none focus:ring-2 focus:ring-[#22D3EE]/30"
                  />
                </div>

                <div>
                  <label className="mb-1.5 block font-mono text-[10px] font-bold uppercase tracking-wider text-[#251896]">
                    Email *
                  </label>
                  <input
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="name@gmail.com"
                    className="w-full rounded-xl border border-[#251896]/20 bg-[#FFFFFF] px-4 py-2.5 text-sm text-[#251896] placeholder:text-[#251896]/40 focus:border-[#22D3EE] focus:outline-none focus:ring-2 focus:ring-[#22D3EE]/30"
                  />
                </div>
              </div>

              <div>
                <label className="mb-1.5 block font-mono text-[10px] font-bold uppercase tracking-wider text-[#251896]">
                  Brand / Company / Role (Optional)
                </label>
                <input
                  type="text"
                  value={role}
                  onChange={(e) => setRole(e.target.value)}
                  placeholder="e.g. Lead Developer, Founder, Creative"
                  className="w-full rounded-xl border border-[#251896]/20 bg-[#FFFFFF] px-4 py-2.5 text-sm text-[#251896] placeholder:text-[#251896]/40 focus:border-[#22D3EE] focus:outline-none focus:ring-2 focus:ring-[#22D3EE]/30"
                />
              </div>

              {error && (
                <p className="rounded-lg bg-[#C81E3A]/10 px-3 py-2 text-xs font-semibold text-[#C81E3A]">
                  {error}
                </p>
              )}

              <button
                type="submit"
                disabled={submitting}
                className="inline-flex w-full cursor-pointer items-center justify-center gap-2 rounded-xl bg-[#C81E3A] px-6 py-3.5 text-xs font-extrabold uppercase tracking-wider text-[#FFFFFF] transition hover:bg-[#9F1239] disabled:opacity-60"
              >
                <span>
                  {submitting ? 'Saving...' : 'Continue To WhatsApp Group'}
                </span>
                <ArrowUpRight className="size-4" />
              </button>
            </form>
          </>
        ) : (
          <div className="py-4 text-center">
            <div className="mx-auto mb-4 inline-flex h-12 w-12 items-center justify-center rounded-full bg-[#251896] text-[#22D3EE]">
              <CheckCircle2 className="size-6" />
            </div>

            <h3 className="text-2xl font-black uppercase tracking-tight text-[#251896]">
              You&apos;re In!
            </h3>
            <p
              style={{
                fontFamily:
                  "var(--font-jakarta), 'Plus Jakarta Sans', sans-serif",
              }}
              className="mx-auto mt-2 max-w-sm text-sm text-[#251896]/75"
            >
              Your details are saved for weekly call updates. Tap below to join
              the Led2Lead WhatsApp group now.
            </p>

            <a
              href={LED2LEAD_WHATSAPP_GROUP}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-6 inline-flex w-full items-center justify-center gap-2 rounded-xl bg-[#C81E3A] px-6 py-3.5 text-xs font-extrabold uppercase tracking-wider text-[#FFFFFF] transition hover:bg-[#9F1239]"
            >
              <span>Join WhatsApp Group</span>
              <ArrowUpRight className="size-4" />
            </a>
          </div>
        )}
      </div>
    </div>
  )
}

// 'use client'

// import React, { useEffect, useState } from 'react'
// import {
//   ArrowUpRight,
//   Check,
//   Crown,
//   Loader2,
//   MessageCircle,
//   X,
// } from 'lucide-react'
// import { LED2LEAD_WHATSAPP_GROUP, Led2LeadModalSource } from './types'

// interface Led2LeadOnboardingModalProps {
//   isOpen: boolean
//   onClose: () => void
//   source: Led2LeadModalSource
// }

// export function Led2LeadOnboardingModal({
//   isOpen,
//   onClose,
//   source,
// }: Led2LeadOnboardingModalProps) {
//   const [fullName, setFullName] = useState('')
//   const [phone, setPhone] = useState('')
//   const [email, setEmail] = useState('')
//   const [brandOrHandle, setBrandOrHandle] = useState('')
//   const [status, setStatus] = useState<'idle' | 'loading' | 'success'>('idle')

//   useEffect(() => {
//     if (!isOpen) return

//     function handleKeyDown(e: KeyboardEvent) {
//       if (e.key === 'Escape') {
//         setStatus('idle')
//         onClose()
//       }
//     }

//     window.addEventListener('keydown', handleKeyDown)
//     return () => window.removeEventListener('keydown', handleKeyDown)
//   }, [isOpen, onClose])

//   function handleClose() {
//     setStatus('idle')
//     onClose()
//   }

//   async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
//     e.preventDefault()
//     setStatus('loading')

//     const googleScriptUrl = process.env.NEXT_PUBLIC_GOOGLE_SCRIPT_URL || ''
//     const payload = {
//       tier: 'open',
//       movement: 'led2lead',
//       eventDate: '2026-12-18',
//       source,
//       fullName,
//       email,
//       phone,
//       brandOrHandle,
//       submittedAt: new Date().toISOString(),
//     }

//     try {
//       if (googleScriptUrl) {
//         await fetch(googleScriptUrl, {
//           method: 'POST',
//           headers: { 'Content-Type': 'text/plain;charset=utf-8' },
//           body: JSON.stringify(payload),
//         })
//       }
//       setFullName('')
//       setPhone('')
//       setEmail('')
//       setBrandOrHandle('')
//       setStatus('success')
//     } catch {
//       setStatus('success')
//     }
//   }

//   if (!isOpen) return null

//   return (
//     <div
//       role="dialog"
//       aria-modal="true"
//       aria-labelledby="led2lead-modal-heading"
//       onClick={handleClose}
//       className="fixed inset-0 z-50 flex items-center justify-center bg-[#07152B]/70 p-4 font-poppins backdrop-blur-md"
//     >
//       <div
//         onClick={(e) => e.stopPropagation()}
//         className="relative max-h-[90vh] w-full max-w-lg overflow-y-auto rounded-3xl border border-[#1D4ED8]/20 bg-white p-6 text-[#0F294A] shadow-2xl sm:p-8"
//       >
//         <div className="mb-5 flex items-center justify-between border-b border-[#0F294A]/10 pb-3.5">
//           <span className="inline-flex items-center gap-1.5 rounded-full bg-[#EFF6FF] px-3 py-1 font-mono text-[10px] font-bold uppercase tracking-widest text-[#1D4ED8]">
//             <Crown className="size-3.5 text-[#1D4ED8]" />
//             <span>LED2LEAD · DEC 18, LAGOS</span>
//           </span>

//           <button
//             type="button"
//             onClick={handleClose}
//             aria-label="Close modal"
//             className="cursor-pointer rounded-full border border-[#0F294A]/15 p-2 text-[#475569] transition-colors hover:bg-[#EFF6FF] hover:text-[#0F294A] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1D4ED8]"
//           >
//             <X className="size-4" />
//           </button>
//         </div>

//         {status === 'success' ? (
//           <div className="flex flex-col items-center py-6 text-center">
//             <div className="mb-4 flex size-12 items-center justify-center rounded-full bg-[#0F294A] text-[#60A5FA] shadow-md">
//               <Check className="size-6 text-[#60A5FA]" />
//             </div>
//             <h3 className="text-xl font-black uppercase text-[#0F294A] sm:text-2xl">
//               You&apos;re On the Led2Lead List!
//             </h3>
//             <p className="mt-2 max-w-sm font-sans text-xs leading-relaxed text-[#475569]">
//               Details logged. Join the official Led2Lead WhatsApp community below for updates and event details:
//             </p>
//             <a
//               href={LED2LEAD_WHATSAPP_GROUP}
//               target="_blank"
//               rel="noopener noreferrer"
//               className="mt-6 flex w-full cursor-pointer items-center justify-center gap-2 rounded-xl bg-[#25D366] px-4 py-3.5 text-xs font-bold uppercase tracking-wider text-white shadow-md transition-all hover:bg-[#1EBE5D] active:scale-[0.98]"
//             >
//               <MessageCircle className="size-4" />
//               <span>Join Led2Lead WhatsApp Group</span>
//               <ArrowUpRight className="size-4" />
//             </a>
//           </div>
//         ) : (
//           <div>
//             <h2
//               id="led2lead-modal-heading"
//               className="text-2xl font-black uppercase tracking-tight text-[#0F294A] sm:text-3xl"
//             >
//               Led2Lead RSVP
//             </h2>
//             <p className="mt-1.5 font-sans text-xs leading-relaxed text-[#475569]">
//               For leaders, aspiring leaders, and builders stepping into bigger ownership on December 18 in Lagos.
//             </p>

//             <form onSubmit={handleSubmit} className="mt-5 flex flex-col gap-3">
//               <div>
//                 <label className="mb-1 block font-mono text-[11px] uppercase text-[#475569]">
//                   Full Name *
//                 </label>
//                 <input
//                   type="text"
//                   required
//                   value={fullName}
//                   onChange={(e) => setFullName(e.target.value)}
//                   placeholder="Victor Aro"
//                   className="w-full rounded-xl border border-[#0F294A]/15 bg-[#F8FAFC] px-3 py-2 text-sm text-[#0F294A] focus:border-[#1D4ED8] focus:outline-none"
//                 />
//               </div>

//               <div className="grid grid-cols-1 gap-2 sm:grid-cols-2">
//                 <div>
//                   <label className="mb-1 block font-mono text-[11px] uppercase text-[#475569]">
//                     WhatsApp Phone *
//                   </label>
//                   <input
//                     type="tel"
//                     required
//                     value={phone}
//                     onChange={(e) => setPhone(e.target.value)}
//                     placeholder="+234..."
//                     className="w-full rounded-xl border border-[#0F294A]/15 bg-[#F8FAFC] px-3 py-2 text-sm text-[#0F294A] focus:border-[#1D4ED8] focus:outline-none"
//                   />
//                 </div>
//                 <div>
//                   <label className="mb-1 block font-mono text-[11px] uppercase text-[#475569]">
//                     Email *
//                   </label>
//                   <input
//                     type="email"
//                     required
//                     value={email}
//                     onChange={(e) => setEmail(e.target.value)}
//                     placeholder="name@gmail.com"
//                     className="w-full rounded-xl border border-[#0F294A]/15 bg-[#F8FAFC] px-3 py-2 text-sm text-[#0F294A] focus:border-[#1D4ED8] focus:outline-none"
//                   />
//                 </div>
//               </div>

//               <div>
//                 <label className="mb-1 block font-mono text-[11px] uppercase text-[#475569]">
//                   Brand / Company / Role (Optional)
//                 </label>
//                 <input
//                   type="text"
//                   value={brandOrHandle}
//                   onChange={(e) => setBrandOrHandle(e.target.value)}
//                   placeholder="e.g. Aspiring leader, Founder, Team lead"
//                   className="w-full rounded-xl border border-[#0F294A]/15 bg-[#F8FAFC] px-3 py-2 text-sm text-[#0F294A] focus:border-[#1D4ED8] focus:outline-none"
//                 />
//               </div>

//               <button
//                 type="submit"
//                 disabled={status === 'loading'}
//                 className="mt-2 flex w-full cursor-pointer items-center justify-center gap-2 rounded-xl bg-[#0F294A] px-5 py-3.5 text-xs font-bold uppercase tracking-wider text-white shadow-md transition-all hover:bg-[#1D4ED8] active:scale-[0.98]"
//               >
//                 {status === 'loading' ? (
//                   <>
//                     <Loader2 className="size-4 animate-spin text-[#60A5FA]" />
//                     <span>Saving Your Spot...</span>
//                   </>
//                 ) : (
//                   <>
//                     <span>Claim Led2Lead Spot</span>
//                     <ArrowUpRight className="size-4" />
//                   </>
//                 )}
//               </button>
//             </form>
//           </div>
//         )}
//       </div>
//     </div>
//   )
// }