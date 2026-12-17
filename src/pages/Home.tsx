import { useEffect } from 'react'
import { useLocation, useNavigate } from 'react-router-dom'
import { Hero } from '../components/Hero'
import { Sculpture } from '../components/Sculpture'
import { Essence } from '../components/Essence'
import { Collection } from '../components/Collection'
import { Projects } from '../components/Projects'
import { Architects } from '../components/Architects'
import { Contact } from '../components/Contact'
import { useSeo } from '../lib/seo'
import { useScrollTo } from '../lib/smooth'
import { ScrollTrigger } from '../lib/motion'

export function Home() {
  useSeo({ path: '/' })
  const location = useLocation()
  const navigate = useNavigate()
  const scrollTo = useScrollTo()

  // chegada vinda de outra página com destino a uma seção
  useEffect(() => {
    const target = (location.state as { scrollTo?: string } | null)?.scrollTo
    if (!target) return
    const t = setTimeout(() => {
      ScrollTrigger.refresh()
      scrollTo(target === 'inicio' ? 0 : `#${target}`)
      navigate('.', { replace: true, state: null })
    }, 450)
    return () => clearTimeout(t)
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [location.state])

  return (
    <>
      <Hero />
      <Sculpture />
      <Essence />
      <Collection />
      <Projects />
      <Architects />
      <Contact />
    </>
  )
}
