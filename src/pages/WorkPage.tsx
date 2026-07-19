import { useState } from 'react'
import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { Navbar } from '../components/Navbar'
import { PROJECTS } from '../data/content'
import { ProjectModal } from '../components/ProjectModal'

export function WorkPage() {
  const [activeProjectTitle, setActiveProjectTitle] = useState<string | null>(null)

  return (
    <>
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        exit={{ opacity: 0, y: -20 }}
        transition={{ duration: 0.4, ease: [0.25, 0.1, 0.25, 1] }}
        className="min-h-screen bg-bg"
      >
        <Navbar activeSection="work" />
        <div className="px-6 py-24 md:px-10 lg:px-16">
          <div className="mx-auto max-w-[1200px]">
            <Link
              to="/"
              className="mb-12 inline-flex items-center gap-2 text-sm text-muted hover:text-text-primary"
            >
              ← Back home
            </Link>
            <h1 className="mb-4 font-display text-5xl italic text-text-primary md:text-6xl">
              All Works
            </h1>
            <p className="mb-16 max-w-lg text-muted">
              A complete archive of projects spanning product design, brand identity, and
              digital experiences.
            </p>
            <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
              {PROJECTS.map((project) => (
                <article
                  key={project.title}
                  className="group relative overflow-hidden rounded-3xl border border-stroke bg-surface"
                >
                  <div className="aspect-[16/10] overflow-hidden">
                    <img
                      src={project.image}
                      alt={project.title}
                      className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                  </div>
                  <div className="p-6 relative z-10 pointer-events-none transition-opacity duration-300 group-hover:opacity-0">
                    <h2 className="font-display text-2xl italic text-text-primary">
                      {project.title}
                    </h2>
                  </div>

                  <div className="absolute inset-0 halftone-overlay pointer-events-none" />
                  <div
                    className="absolute inset-0 flex items-center justify-center bg-bg/70 opacity-0 backdrop-blur-lg transition-opacity duration-300 group-hover:opacity-100 cursor-pointer z-20"
                    onClick={() => setActiveProjectTitle(project.title)}
                  >
                    <span className="relative rounded-full bg-white px-5 py-2.5 text-sm text-bg pointer-events-none">
                      <span className="absolute inset-[-2px] -z-10 rounded-full accent-gradient animate-gradient-shift bg-[length:200%_200%]" />
                      View — <span className="font-display italic">{project.title}</span>
                    </span>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </div>
      </motion.div>
      <ProjectModal
        activeProjectTitle={activeProjectTitle}
        onClose={() => setActiveProjectTitle(null)}
      />
    </>
  )
}
