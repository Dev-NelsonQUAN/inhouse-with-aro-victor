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

export function Led2LeadClientPage() {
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