import CareersBenefitsSection from '@/components/careers/CareersBenefitsSection'
import CareersCultureSection from '@/components/careers/CareersCultureSection'
import CareersHero from '@/components/careers/CareersHero'
import CareersOpeningsSection from '@/components/careers/CareersOpeningsSection'
import React from 'react'

function page() {
  return (
    <>
    <CareersHero/>
    <CareersCultureSection/>
    <CareersBenefitsSection/>
    <CareersOpeningsSection/>
    </>
  )
}

export default page
