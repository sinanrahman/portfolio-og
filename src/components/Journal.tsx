import { motion } from 'framer-motion'
import { JOURNAL_ENTRIES } from '../data/content'

const fadeInUp = {
  initial: { opacity: 0, y: 30 },
  whileInView: { opacity: 1, y: 0 },
  transition: { duration: 1, ease: [0.25, 0.1, 0.25, 1] },
  viewport: { once: true, margin: '-100px' },
}

export function Journal() {
  return (
    <section className="bg-bg py-16 md:py-24">
      <div className="mx-auto max-w-[1200px] px-6 md:px-10 lg:px-16">
        <motion.div {...fadeInUp} className="mb-12 flex flex-col gap-4 md:mb-16 md:flex-row md:items-end md:justify-between">
          <div>
            <div className="mb-4 flex items-center gap-3">
              <span className="h-px w-8 bg-stroke" />
              <span className="text-xs uppercase tracking-[0.3em] text-muted">Journal</span>
            </div>
            <h2 className="mb-3 text-3xl text-text-primary md:text-4xl lg:text-5xl">
              Beyond the<span className="font-display italic"> Stack</span>
            </h2>
            <p className="max-w-lg text-sm text-muted md:text-base">
              Exploring the ideas, technologies, and systems shaping the way I build digital experiences — from immersive interfaces to scalable architecture.
            </p>
          </div>
        </motion.div>

        <div className="flex flex-col gap-4">
          {JOURNAL_ENTRIES.map((entry, i) => (
            <motion.a
              key={entry.title}
              href="#"
              {...fadeInUp}
              transition={{ ...fadeInUp.transition, delay: i * 0.1 }}
              className="group flex items-center gap-4 rounded-[40px] border border-stroke bg-surface/30 p-4 transition-colors hover:bg-surface sm:gap-6 sm:rounded-full"
            >
              <img
                src={entry.image}
                alt=""
                className="h-14 w-14 shrink-0 rounded-full object-cover sm:h-16 sm:w-16"
              />
              <div className="min-w-0 flex-1 flex flex-col justify-center">
                <h3 className="truncate text-sm font-medium text-text-primary transition-colors group-hover:text-text-primary md:text-base mb-1">
                  {entry.title}
                </h3>
                <p className="text-xs text-muted/80 truncate">{entry.description}</p>
              </div>
              <span className="hidden shrink-0 text-xs font-mono text-muted/60 sm:block">{entry.tags}</span>
            </motion.a>
          ))}
        </div>
      </div>
    </section>
  )
}
