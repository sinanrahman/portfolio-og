import { useEffect, useRef } from 'react'
import gsap from 'gsap'
import { HlsVideo } from './HlsVideo'
import { SOCIAL_LINKS } from '../data/content'

const MARQUEE_TEXT = 'BUILDING THE FUTURE • '

export function ContactFooter() {
  const marqueeRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const el = marqueeRef.current
    if (!el) return

    const tween = gsap.to(el, {
      xPercent: -50,
      duration: 40,
      ease: 'none',
      repeat: -1,
    })

    return () => {
      tween.kill()
    }
  }, [])

  return (
    <footer id="contact" className="relative overflow-hidden bg-bg pt-16 md:pt-20">
      <div className="absolute inset-0">
        <HlsVideo flipped />
        <div className="absolute inset-0 bg-black/60" />
      </div>

      <div className="relative z-10 overflow-hidden py-8">
        <div ref={marqueeRef} className="flex whitespace-nowrap">
          {Array.from({ length: 10 }).map((_, i) => (
            <span
              key={i}
              className="px-4 font-display text-4xl italic text-white/20 md:text-6xl lg:text-7xl"
            >
              {MARQUEE_TEXT}
            </span>
          ))}
        </div>
      </div>

      <div className="relative z-10 flex flex-col items-center px-6 pb-8 pt-12 md:pb-12">
        <p className="mb-4 text-xs uppercase tracking-[0.3em] text-white/70">Get in touch</p>
        <a
          href="mailto:sinankrahman@gmail.com"
          className="gradient-ring-hover relative mb-16 rounded-full border border-stroke bg-surface/80 px-8 py-4 text-lg text-white backdrop-blur-md transition-all hover:border-transparent md:text-xl"
        >
          sinankrahman@gmail.com
        </a>

        <div className="flex w-full max-w-[1200px] flex-col items-center justify-between gap-6 border-t border-stroke/50 pt-8 md:flex-row">
          <div className="flex flex-wrap justify-center gap-6">
            {SOCIAL_LINKS.map((link) => (
              <a
                key={link.label}
                href={link.href}
                target="_blank"
                rel="noopener noreferrer"
                className="text-sm text-white/70 transition-colors hover:text-white"
              >
                {link.label}
              </a>
            ))}
          </div>
          <div className="flex items-center gap-2 text-sm text-white/70">
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-green-400 opacity-75" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-green-500" />
            </span>
            Available for projects
          </div>
        </div>
      </div>
    </footer>
  )
}
