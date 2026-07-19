import { motion, AnimatePresence } from 'framer-motion'
import { PROJECT_MODALS } from '../data/content'

interface ProjectModalProps {
  activeProjectTitle: string | null
  onClose: () => void
}

export function ProjectModal({ activeProjectTitle, onClose }: ProjectModalProps) {
  const activeModalData = activeProjectTitle ? PROJECT_MODALS[activeProjectTitle] : null

  return (
    <AnimatePresence>
      {activeProjectTitle && activeModalData && (
        <motion.div
          initial={{ x: '100%' }}
          animate={{ x: 0 }}
          exit={{ x: '100%' }}
          transition={{ duration: 0.7, ease: [0.76, 0, 0.24, 1] }}
          className="fixed inset-0 z-[100] bg-black text-white flex flex-col overflow-y-auto"
        >
          <div className="sticky top-0 right-0 w-full flex justify-end p-6 md:p-10 z-10">
            <button
              onClick={onClose}
              className="text-white/60 hover:text-white transition-colors text-xs uppercase tracking-[0.3em] p-4"
            >
              Close
            </button>
          </div>

          <div className="flex-1 flex flex-col justify-center px-6 md:px-12 pb-20 max-w-[1200px] mx-auto w-full pt-12">
            <motion.div
              initial={{ opacity: 0, y: 40 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.3, ease: [0.25, 0.1, 0.25, 1] }}
              className="grid grid-cols-1 md:grid-cols-2 gap-12 md:gap-20 w-full"
            >
              {/* Left Column */}
              <div className="flex flex-col">
                {/* Top section: Title & Icons */}
                <div className="flex items-center mb-16">
                  <h1 className="font-display text-4xl italic leading-[1] tracking-tight text-white md:text-6xl lg:text-7xl uppercase break-words max-w-[80%]">
                    {activeProjectTitle}
                  </h1>
                  <div className="ml-auto flex gap-3">
                    {activeModalData.liveLink && activeModalData.liveLink !== '#' && (
                      <a href={activeModalData.liveLink} target="_blank" rel="noopener noreferrer" className="p-3 border border-white/20 bg-transparent text-white/70 hover:text-white rounded-xl transition-colors">
                        <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"></path><polyline points="15 3 21 3 21 9"></polyline><line x1="10" y1="14" x2="21" y2="3"></line></svg>
                      </a>
                    )}
                    {activeModalData.githubLink && activeModalData.githubLink !== '#' && (
                      <a href={activeModalData.githubLink} target="_blank" rel="noopener noreferrer" className="p-3 border border-white/20 bg-transparent text-white/70 hover:text-white rounded-xl transition-colors">
                        <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M9 19c-5 1.5-5-2.5-7-3m14 6v-3.87a3.37 3.37 0 0 0-.94-2.61c3.14-.35 6.44-1.54 6.44-7A5.44 5.44 0 0 0 20 4.77 5.07 5.07 0 0 0 19.91 1S18.73.65 16 2.48a13.38 13.38 0 0 0-7 0C6.27.65 5.09 1 5.09 1A5.07 5.07 0 0 0 5 4.77a5.44 5.44 0 0 0-1.5 3.78c0 5.42 3.3 6.61 6.44 7A3.37 3.37 0 0 0 9 18.13V22"></path></svg>
                      </a>
                    )}
                  </div>
                </div>

                <p className="text-[15px] md:text-[17px] leading-relaxed text-white/80 mb-12">
                  {activeModalData.description}
                </p>

                {/* Tech stack pills */}
                <div className="flex flex-wrap gap-3">
                  {activeModalData.tech.map(tech => (
                    <span key={tech} className="px-5 py-2.5 rounded-full border border-white/20 bg-transparent text-white text-sm">
                      {tech}
                    </span>
                  ))}
                </div>
              </div>

              {/* Right Column */}
              <div className="flex flex-col">
                {/* Featured pill */}
                <div className="bg-transparent border border-white/20 text-white text-xs font-bold tracking-[0.2em] rounded-full px-6 py-2.5 mb-12 w-fit">
                  {activeModalData.projectType.toUpperCase()}
                </div>

                <h2 className="text-white text-[17px] font-medium mb-8">
                  {activeModalData.subtitle}
                </h2>

                {/* Feature cards */}
                <div className="space-y-4">
                  {activeModalData.features.map(feature => (
                    <div key={feature.text} className="flex items-center gap-4 bg-transparent border border-white/20 rounded-2xl px-6 py-4">
                      <span className="text-xl">{feature.icon}</span>
                      <span className="text-white/80 text-[15px]">{feature.text}</span>
                    </div>
                  ))}
                </div>
              </div>
            </motion.div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
