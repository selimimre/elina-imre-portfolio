import { setRequestLocale } from 'next-intl/server'
import portfolioData from '@/data/portfolio.json'
import type { PortfolioProject } from '@/types/portfolio'
import Navigation from '@/components/Navigation'
import Hero from '@/components/Hero'
import About from '@/components/About'
import Expertise from '@/components/Expertise'
import Hospitality from '@/components/Hospitality'
import Languages from '@/components/Languages'
import Work from '@/components/Work'
import CreativeStyles from '@/components/CreativeStyles'
import Testimonials from '@/components/Testimonials'
import Services from '@/components/Services'
import Contact from '@/components/Contact'
import Footer from '@/components/Footer'

const locales = ['en', 'tr', 'ru', 'uk']

export function generateStaticParams() {
  return locales.map((locale) => ({ locale }))
}

export default function Home({ params: { locale } }: { params: { locale: string } }) {
  setRequestLocale(locale)

  return (
    <main>
      <Navigation />
      <Hero />
      <About />
      <Expertise />
      <Hospitality />
      <Languages />
      <Work portfolioProjects={portfolioData.projects as PortfolioProject[]} />
      <CreativeStyles />
      <Testimonials />
      <Services />
      <Contact />
      <Footer />
    </main>
  )
}
