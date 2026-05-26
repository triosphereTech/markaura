import ContactFormSection from '@/components/contact/ContactFormSection'
import ContactHero from '@/components/contact/ContactHero'
import FAQSection from '@/components/FAQSection'
import React from 'react'

function page() {
  return (
    <>
        <ContactHero/>
        <ContactFormSection/>
        <FAQSection/>
    </>
  )
}

export default page
