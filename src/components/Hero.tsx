import { useEffect, useRef, useState } from 'react'
import gsap from 'gsap'
import { HlsVideo } from './HlsVideo'
import { Navbar } from './Navbar'
import { ROLES } from '../data/content'

export function Hero() {
  const sectionRef = useRef<HTMLElement>(null)
  const [roleIndex, setRoleIndex] = useState(0)

  useEffect(() => {
    const interval = setInterval(() => {
      setRoleIndex((prev) => (prev + 1) % ROLES.length)
    }, 2000)
    return () => clearInterval(interval)
  }, [])

  useEffect(() => {
    const ctx = gsap.context(() => {
      const tl = gsap.timeline({ defaults: { ease: 'power3.out' } })

      tl.from('.name-reveal', {
        opacity: 0,
        y: 50,
        duration: 1.2,
        delay: 0.1,
      }).from(
        '.blur-in',
        {
          opacity: 0,
          filter: 'blur(10px)',
          y: 20,
          duration: 1,
          stagger: 0.1,
        },
        0.3,
      )
    }, sectionRef)

    return () => ctx.revert()
  }, [])

  return (
    <section
      id="home"
      ref={sectionRef}
      className="relative flex min-h-screen items-center justify-center overflow-hidden"
    >
      <div className="absolute inset-0">
        <HlsVideo />
        <div className="absolute inset-0 bg-black/20" />
        <div className="absolute bottom-0 left-0 right-0 h-48 bg-gradient-to-t from-bg to-transparent" />
      </div>

      <Navbar activeSection="home" />

      <div className="relative z-10 px-6 text-center md:px-10">
        <p className="blur-in mb-8 text-xs uppercase tracking-[0.3em] text-white/70">
          COLLECTION &apos;26
        </p>

        <h1 className="name-reveal mb-6 font-display text-6xl italic leading-[0.9] tracking-tight text-white md:text-8xl lg:text-9xl">
          Sinan Rahman K
        </h1>

        <p className="blur-in mb-12 text-sm md:text-base">
          <span className="text-white/70">A </span>
          <span
            key={roleIndex}
            className="inline-block animate-role-fade-in font-display italic text-white"
          >
            {ROLES[roleIndex]}
          </span>
          <span className="text-white/70"> lives in Kerala.</span>
        </p>

        <p className="blur-in mx-auto mb-12 max-w-md text-sm text-white/70 md:text-base">
          Designing seamless digital interactions by focusing on the unique
          nuances which bring systems to life.
        </p>

        <div className="blur-in inline-flex flex-wrap justify-center gap-4">
          <a
            href="#work"
            className="gradient-ring-hover group relative rounded-full bg-white px-7 py-3.5 text-sm text-black transition-all hover:scale-105 hover:bg-transparent hover:text-white"
          >
            See Works
          </a>
          <a
            href="mailto:sinankrahman@gmail.com"
            className="gradient-ring-hover relative rounded-full border-2 border-white/20 bg-transparent px-7 py-3.5 text-sm text-white transition-all hover:scale-105 hover:border-white/50"
          >
            Reach out...
          </a>
        </div>
      </div>

      <div className="absolute bottom-4 left-1/2 z-10 flex -translate-x-1/2 flex-col items-center gap-1">
        <span className="text-xs uppercase tracking-[0.2em] text-white/70">Scroll</span>
        <div className="relative h-10 w-px overflow-hidden bg-stroke">
          <div className="absolute left-0 top-0 h-1/2 w-full accent-gradient animate-scroll-down" />
        </div>
        <div className="h-6 w-px bg-gradient-to-b from-white/40 to-transparent" />
      </div>
    </section>
  )
}
