import { useState } from 'react'
import { LoadingScreen } from '../components/LoadingScreen'
import { Hero } from '../components/Hero'
import { SelectedWorks } from '../components/SelectedWorks'
import { About } from '../components/About'
import { Journal } from '../components/Journal'
import { Explorations } from '../components/Explorations'
import { Stats } from '../components/Stats'
import { ContactFooter } from '../components/ContactFooter'

export function Index() {
  const [isLoading, setIsLoading] = useState(true)

  return (
    <>
      {isLoading && <LoadingScreen onComplete={() => setIsLoading(false)} />}
      <main>
        <Hero />
        <SelectedWorks />
        <About />
        <Journal />
        <Explorations />
        <Stats />
        <ContactFooter />
      </main>
    </>
  )
}
