import { motion } from 'framer-motion'

const fadeInUp = {
  initial: { opacity: 0, y: 30 },
  whileInView: { opacity: 1, y: 0 },
  transition: { duration: 1, ease: [0.25, 0.1, 0.25, 1] },
  viewport: { once: true, margin: '-100px' },
}

export function About() {
  return (
    <section id="about" className="bg-bg py-16 md:py-24">
      <div className="mx-auto max-w-[1200px] px-6 md:px-10 lg:px-16">
        <motion.div {...fadeInUp} className="mb-12">
          <div className="mb-4 flex items-center gap-3">
            <span className="h-px w-8 bg-stroke" />
            <span className="text-xs uppercase tracking-[0.3em] text-muted">About</span>
          </div>
          <h2 className="mb-3 text-3xl text-text-primary md:text-4xl lg:text-5xl">
            Who I <span className="font-display italic">Am</span>
          </h2>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-12 gap-12 md:gap-20 items-center">
          <motion.div 
            {...fadeInUp} 
            transition={{ ...fadeInUp.transition, delay: 0.1 }}
            className="md:col-span-5 relative"
          >
            <div className="aspect-[4/5] rounded-3xl overflow-hidden border border-stroke relative group">
              <img 
                src="/sinan.PNG" 
                alt="Who I am" 
                className="w-full h-full object-cover grayscale-[30%] transition-transform duration-700 group-hover:scale-105"
              />
              <div className="absolute inset-0 halftone-overlay pointer-events-none opacity-50" />
            </div>
          </motion.div>

          <motion.div 
            {...fadeInUp}
            transition={{ ...fadeInUp.transition, delay: 0.2 }}
            className="md:col-span-7 flex flex-col gap-6 text-[15px] md:text-[17px] leading-relaxed text-muted"
          >
            <p className="text-text-primary text-xl md:text-2xl font-medium leading-normal mb-2">
              I'm a developer who genuinely cares about the final output of my work.
            </p>
            <p>
              I enjoy building responsive and visually engaging frontends, experimenting with different styles in React using Tailwind and various libraries.
            </p>
            <p>
              At the same time, I feel most at home working on the backend — where data, logic, and architecture quietly power everything users don't see. I enjoy solving problems behind the scenes, especially the ones that aren't visible but make a real difference.
            </p>
            <p>
              There's nothing more rewarding than seeing someone use my project live and knowing that something I built is helping them in a meaningful way.
            </p>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
