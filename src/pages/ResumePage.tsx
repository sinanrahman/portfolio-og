import { motion } from 'framer-motion'
import { Link } from 'react-router-dom'
import { Navbar } from '../components/Navbar'
import { RESUME_DATA } from '../data/content'

export function ResumePage() {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -20 }}
      transition={{ duration: 0.4, ease: [0.25, 0.1, 0.25, 1] }}
      className="min-h-screen bg-bg"
    >
      <Navbar activeSection="resume" />
      <div className="px-6 py-24 md:px-10 lg:px-16">
        <div className="mx-auto max-w-[800px]">
          <Link
            to="/"
            className="mb-12 inline-flex items-center gap-2 text-sm text-muted hover:text-text-primary"
          >
            ← Back home
          </Link>
          <div className="mb-16 flex flex-col items-center gap-8 border-b border-stroke pb-12 md:flex-row md:items-start md:gap-12">
            <div className="shrink-0 relative group">
              <div className="absolute inset-0 bg-white/5 rounded-full blur-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-700" />
              <img 
                src="/sinan.PNG" 
                alt="Sinan Rahman K" 
                className="relative w-36 h-36 md:w-48 md:h-48 rounded-full object-cover grayscale group-hover:grayscale-0 transition-all duration-500 border border-white/10 shadow-2xl"
              />
            </div>
            <div className="flex-1 text-center md:text-left">
              <h1 className="mb-2 font-display text-5xl italic text-text-primary md:text-6xl">
                Sinan Rahman K
              </h1>
              <p className="mb-6 text-sm uppercase tracking-[0.2em] text-muted">Full Stack Web Developer</p>
              <p className="text-muted leading-relaxed max-w-2xl mx-auto md:mx-0">
                {RESUME_DATA.summary}
              </p>
            </div>
          </div>

          <section className="mb-16">
            <h2 className="mb-8 text-xs uppercase tracking-[0.3em] text-muted border-b border-stroke pb-4">Experience</h2>
            <div className="space-y-12">
              {RESUME_DATA.experience.map((item) => (
                <div key={item.company} className="">
                  <div className="flex flex-col justify-between gap-2 sm:flex-row sm:items-baseline mb-4">
                    <h3 className="font-display text-2xl italic text-text-primary">{item.role}</h3>
                    <span className="text-sm text-muted shrink-0">{item.years}</span>
                  </div>
                  <p className="text-text-primary mb-4 font-medium">{item.company}</p>
                  <ul className="list-disc pl-5 space-y-2 text-muted text-sm md:text-base">
                    {item.points.map((point, index) => (
                      <li key={index} className="leading-relaxed">{point}</li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </section>

          <section className="mb-16">
            <h2 className="mb-8 text-xs uppercase tracking-[0.3em] text-muted border-b border-stroke pb-4">Client Projects</h2>
            <div className="space-y-12">
              {RESUME_DATA.clientProjects.map((item) => (
                <div key={item.title} className="">
                  <h3 className="font-display text-2xl italic text-text-primary mb-2">{item.title}</h3>
                  <p className="text-muted text-sm mb-4">{item.tech}</p>
                  <ul className="list-disc pl-5 space-y-2 text-muted text-sm md:text-base">
                    {item.points.map((point, index) => (
                      <li key={index} className="leading-relaxed">{point}</li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </section>

          <section className="mb-16">
            <h2 className="mb-8 text-xs uppercase tracking-[0.3em] text-muted border-b border-stroke pb-4">Personal Projects</h2>
            <div className="space-y-12">
              {RESUME_DATA.personalProjects.map((item) => (
                <div key={item.title} className="">
                  <h3 className="font-display text-2xl italic text-text-primary mb-2">{item.title}</h3>
                  <p className="text-muted text-sm mb-4">{item.tech}</p>
                  <ul className="list-disc pl-5 space-y-2 text-muted text-sm md:text-base">
                    {item.points.map((point, index) => (
                      <li key={index} className="leading-relaxed">{point}</li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </section>

          <section className="mb-16">
            <h2 className="mb-8 text-xs uppercase tracking-[0.3em] text-muted border-b border-stroke pb-4">Technical Skills</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              {RESUME_DATA.skills.map((skill) => (
                <div key={skill.category}>
                  <h3 className="text-text-primary font-medium mb-2">{skill.category}</h3>
                  <p className="text-muted text-sm leading-relaxed">{skill.technologies}</p>
                </div>
              ))}
            </div>
          </section>

          <section className="mb-16">
            <h2 className="mb-8 text-xs uppercase tracking-[0.3em] text-muted border-b border-stroke pb-4">Education</h2>
            <div className="space-y-8">
              {RESUME_DATA.education.map((item) => (
                <div key={item.degree} className="">
                  <div className="flex flex-col justify-between gap-2 sm:flex-row sm:items-baseline mb-2">
                    <h3 className="font-display text-xl italic text-text-primary">{item.degree}</h3>
                    <span className="text-sm text-muted shrink-0">{item.years}</span>
                  </div>
                  <p className="text-muted">{item.institution}</p>
                </div>
              ))}
            </div>
          </section>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-16 mb-16">
            <section>
              <h2 className="mb-8 text-xs uppercase tracking-[0.3em] text-muted border-b border-stroke pb-4">Certifications</h2>
              <div className="space-y-6">
                {RESUME_DATA.certifications.map((cert) => (
                  <div key={cert.title}>
                    <div className="flex flex-col gap-1 mb-2">
                      <h3 className="font-display text-lg italic text-text-primary">{cert.title}</h3>
                      <p className="text-text-primary text-sm font-medium">{cert.issuer} — <span className="text-muted">{cert.date}</span></p>
                    </div>
                    <p className="text-muted text-sm">{cert.details}</p>
                  </div>
                ))}
              </div>
            </section>

            <section>
              <h2 className="mb-8 text-xs uppercase tracking-[0.3em] text-muted border-b border-stroke pb-4">Languages</h2>
              <ul className="flex flex-wrap gap-4 text-muted">
                {RESUME_DATA.languages.map((lang) => (
                  <li key={lang} className="bg-surface border border-stroke px-4 py-2 rounded-full text-sm">
                    {lang}
                  </li>
                ))}
              </ul>
            </section>
          </div>

        </div>
      </div>
    </motion.div>
  )
}
