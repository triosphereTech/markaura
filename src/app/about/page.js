import AgencyPhilosophy from '@/components/about/AgencyPhilosophy'
import CapabilitiesSection from '@/components/about/CapabilitiesSection'
import FounderSection from '@/components/about/FounderSection'
import AboutHero from '@/components/about/hero'
import StudioSection from '@/components/about/StudioSection'
import WhatWeActuallyDo from '@/components/about/WhatWeActuallyDo'
import React from 'react'

function page() {
  return (
   <>
   <AboutHero/>
   <WhatWeActuallyDo/>
   <AgencyPhilosophy/>
   <FounderSection/>
   <CapabilitiesSection/>
   <StudioSection/>
   </>
  )
}

export default page
