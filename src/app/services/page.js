import ProcessSection from '@/components/services/ProcessSection'
import ResultsSection from '@/components/services/ResultsSection'
import ServicesCTA from '@/components/services/ServicesCTA'
import ServicesHero from '@/components/services/ServicesHero'
import ServicesTabsSection from '@/components/services/ServicesTabsSection'
import React from 'react'

function page() {
  return (
    <>
        <ServicesHero/>
        <ServicesTabsSection/>
        <ProcessSection/>
        <ResultsSection/>
        <ServicesCTA/>
    </>
  )
}

export default page
