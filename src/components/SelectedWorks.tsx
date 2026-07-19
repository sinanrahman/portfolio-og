import { useState } from 'react'
import { Link } from 'react-router-dom'
import { motion, AnimatePresence } from 'framer-motion'
import { PROJECTS } from '../data/content'

const fadeInUp = {
  initial: { opacity: 0, y: 30 },
  whileInView: { opacity: 1, y: 0 },
  transition: { duration: 1, ease: [0.25, 0.1, 0.25, 1] },
  viewport: { once: true, margin: '-100px' },
}

import { ProjectModal } from './ProjectModal'

function SectionHeader({
  eyebrow,
  heading,
  italicWord,
  subtext,
  showViewAll = true,
}: {
  eyebrow: string
  heading: string
  italicWord: string
  subtext: string
  showViewAll?: boolean
}) {
  const parts = heading.split(`*${italicWord}*`)

  return (
    <motion.div {...fadeInUp} className="mb-12 flex flex-col gap-4 md:mb-16 md:flex-row md:items-end md:justify-between">
      <div>
        <div className="mb-4 flex items-center gap-3">
          <span className="h-px w-8 bg-stroke" />
          <span className="text-xs uppercase tracking-[0.3em] text-muted">{eyebrow}</span>
        </div>
        <h2 className="mb-3 text-3xl text-text-primary md:text-4xl lg:text-5xl">
          {parts[0]}
          <span className="font-display italic">{italicWord}</span>
          {parts[1]}
        </h2>
        <p className="max-w-lg text-sm text-muted md:text-base">{subtext}</p>
      </div>
      {showViewAll && (
        <Link
          to="/work"
          className="gradient-ring-hover hidden items-center gap-2 self-start rounded-full border border-stroke bg-surface px-5 py-2.5 text-sm text-text-primary transition-all hover:border-transparent md:inline-flex"
        >
          View all work <span>→</span>
        </Link>
      )}
    </motion.div>
  )
}

export function SelectedWorks() {
  const [activeProjectTitle, setActiveProjectTitle] = useState<string | null>(null)

  return (
    <>
      <section id="work" className="bg-bg py-12 md:py-16">
        <div className="mx-auto max-w-[1200px] px-6 md:px-10 lg:px-16">
          <SectionHeader
            eyebrow="Selected Work"
            heading="Featured *projects*"
            italicWord="projects"
            subtext="A selection of projects I've worked on, from concept to launch."
          />

          <div className="grid grid-cols-1 gap-5 md:grid-cols-12 md:gap-6">
            {PROJECTS.filter(p => ['Eatsee', 'Noor Al Amal', 'Idle-Shark'].includes(p.title)).map((project) => (
              <motion.article
                key={project.title}
                {...fadeInUp}
                className={`group relative overflow-hidden rounded-3xl border border-stroke bg-surface ${project.span} ${project.aspect}`}
              >
                <img
                  src={project.image}
                  alt={project.title}
                  className="absolute inset-0 h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                />
                <div className="absolute inset-0 halftone-overlay" />
                <div
                  className="absolute inset-0 flex items-center justify-center bg-bg/70 opacity-0 backdrop-blur-lg transition-opacity duration-300 group-hover:opacity-100 cursor-pointer"
                  onClick={() => {
                    if (project.title) {
                      setActiveProjectTitle(project.title)
                    }
                  }}
                >
                  <span className="relative rounded-full bg-white px-5 py-2.5 text-sm text-bg pointer-events-none">
                    <span className="absolute inset-[-2px] -z-10 rounded-full accent-gradient animate-gradient-shift bg-[length:200%_200%]" />
                    View — <span className="font-display italic">{project.title}</span>
                  </span>
                </div>
              </motion.article>
            ))}
          </div>
        </div>
      </section>

      <ProjectModal 
        activeProjectTitle={activeProjectTitle} 
        onClose={() => setActiveProjectTitle(null)} 
      />
    </>
  )
}
