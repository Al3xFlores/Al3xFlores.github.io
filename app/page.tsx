import { SiteNav } from '@/components/site/site-nav'
import { Hero } from '@/components/site/hero'
import { Journey } from '@/components/site/journey'
import { Specialties } from '@/components/site/specialties'
import { Deliveries } from '@/components/site/deliveries'
import { AntiFraudPlatforms } from '@/components/site/anti-fraud-platforms'
import { Technologies } from '@/components/site/technologies'
import { Contact } from '@/components/site/contact'
import { SiteFooter } from '@/components/site/site-footer'

export default function Page() {
  return (
    <>
      <SiteNav />
      <main>
        <Hero />
        <Journey />
        <Specialties />
        <Deliveries />
        <AntiFraudPlatforms />
        <Technologies />
        <Contact />
      </main>
      <SiteFooter />
    </>
  )
}
