import { useEffect, useRef, useState } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { EXPLORATIONS } from '../data/content'

gsap.registerPlugin(ScrollTrigger)

export function Explorations() {
  const sectionRef = useRef<HTMLElement>(null)
  const contentRef = useRef<HTMLDivElement>(null)
  const leftColRef = useRef<HTMLDivElement>(null)
  const rightColRef = useRef<HTMLDivElement>(null)
  const [lightboxImage, setLightboxImage] = useState<string | null>(null)

  const leftItems = EXPLORATIONS.filter((_, i) => i % 2 === 0)
  const rightItems = EXPLORATIONS.filter((_, i) => i % 2 === 1)

  useEffect(() => {
    const section = sectionRef.current
    const content = contentRef.current
    const leftCol = leftColRef.current
    const rightCol = rightColRef.current

    if (!section || !content || !leftCol || !rightCol) return

    const pinTrigger = ScrollTrigger.create({
      trigger: section,
      start: 'top top',
      end: 'bottom bottom',
      pin: content,
      pinSpacing: false,
    })

    const leftAnim = gsap.to(leftCol, {
      y: -300,
      ease: 'none',
      scrollTrigger: {
        trigger: section,
        start: 'top top',
        end: 'bottom bottom',
        scrub: true,
      },
    })

    const rightAnim = gsap.to(rightCol, {
      y: 300,
      ease: 'none',
      scrollTrigger: {
        trigger: section,
        start: 'top top',
        end: 'bottom bottom',
        scrub: true,
      },
    })

    return () => {
      pinTrigger.kill()
      leftAnim.scrollTrigger?.kill()
      rightAnim.scrollTrigger?.kill()
    }
  }, [])

  return (
    <section ref={sectionRef} className="relative min-h-[300vh] bg-bg">
      <div
        ref={contentRef}
        className="relative z-10 flex h-screen flex-col items-center justify-center px-6 text-center"
      >
        <div className="mb-4 flex items-center justify-center gap-3">
          <span className="h-px w-8 bg-stroke" />
          <span className="text-xs uppercase tracking-[0.3em] text-muted">Explorations</span>
        </div>
        <h2 className="mb-3 text-3xl text-text-primary md:text-4xl lg:text-5xl">
          Visual <span className="font-display italic">playground</span>
        </h2>
        <p className="mb-8 max-w-md text-sm text-muted md:text-base">
         Experiments, workflows, and interactive experiences exploring motion, color, and form.
        </p>
        <a
          href="https://dribbble.com"
          target="_blank"
          rel="noopener noreferrer"
          className="gradient-ring-hover relative rounded-full border border-stroke bg-surface px-5 py-2.5 text-sm text-text-primary transition-all hover:border-transparent"
        >
          View on Dribbble ↗
        </a>
      </div>

      <div className="pointer-events-none absolute inset-0 z-20 flex items-center justify-center px-6">
        <div className="grid w-full max-w-[1400px] grid-cols-2 gap-12 md:gap-40">
          <div ref={leftColRef} className="flex flex-col items-end gap-16 pt-32">
            {leftItems.map((item) => (
              <button
                key={item.image}
                type="button"
                onClick={() => setLightboxImage(item.image)}
                className="pointer-events-auto aspect-square w-full max-w-[320px] overflow-hidden rounded-2xl border border-stroke transition-transform hover:scale-105"
                style={{ transform: `rotate(${item.rotation}deg)` }}
              >
                {item.image.endsWith('.mov') || item.image.endsWith('.mp4') ? (
                  <video src={item.image} autoPlay loop muted playsInline className="h-full w-full object-cover" />
                ) : (
                  <img src={item.image} alt="" className="h-full w-full object-cover" />
                )}
              </button>
            ))}
          </div>
          <div ref={rightColRef} className="flex flex-col items-start gap-16 pt-64">
            {rightItems.map((item) => (
              <button
                key={item.image}
                type="button"
                onClick={() => setLightboxImage(item.image)}
                className="pointer-events-auto aspect-square w-full max-w-[320px] overflow-hidden rounded-2xl border border-stroke transition-transform hover:scale-105"
                style={{ transform: `rotate(${item.rotation}deg)` }}
              >
                {item.image.endsWith('.mov') || item.image.endsWith('.mp4') ? (
                  <video src={item.image} autoPlay loop muted playsInline className="h-full w-full object-cover" />
                ) : (
                  <img src={item.image} alt="" className="h-full w-full object-cover" />
                )}
              </button>
            ))}
          </div>
        </div>
      </div>

      {lightboxImage && (
        <div
          className="fixed inset-0 z-[100] flex items-center justify-center bg-black/80 p-6 backdrop-blur-sm"
          onClick={() => setLightboxImage(null)}
          onKeyDown={(e) => e.key === 'Escape' && setLightboxImage(null)}
          role="dialog"
          aria-modal="true"
        >
          {lightboxImage.endsWith('.mov') || lightboxImage.endsWith('.mp4') ? (
            <video
              src={lightboxImage}
              autoPlay
              loop
              muted
              playsInline
              controls
              className="max-h-[90vh] max-w-full rounded-2xl object-contain"
            />
          ) : (
            <img
              src={lightboxImage}
              alt=""
              className="max-h-[90vh] max-w-full rounded-2xl object-contain"
            />
          )}
          <button
            type="button"
            onClick={() => setLightboxImage(null)}
            className="absolute right-6 top-6 text-2xl text-text-primary"
            aria-label="Close"
          >
            ×
          </button>
        </div>
      )}
    </section>
  )
}
