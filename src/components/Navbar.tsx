import { useEffect, useState } from 'react'
import { Link, useLocation, useNavigate } from 'react-router-dom'
import { NAV_LINKS } from '../data/content'

export function Navbar({ activeSection = 'home' }: { activeSection?: string }) {
  const [scrolled, setScrolled] = useState(false)
  const [hidden, setHidden] = useState(false)
  const location = useLocation()
  const navigate = useNavigate()

  useEffect(() => {
    let lastScrollY = window.scrollY
    
    const handleScroll = () => {
      const currentScrollY = window.scrollY
      setScrolled(currentScrollY > 100)
      
      if (currentScrollY > lastScrollY && currentScrollY > 100) {
        setHidden(true)
      } else {
        setHidden(false)
      }
      
      lastScrollY = currentScrollY
    }
    
    window.addEventListener('scroll', handleScroll, { passive: true })
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  const handleHomeClick = (e: React.MouseEvent) => {
    e.preventDefault()
    if (location.pathname === '/') {
      document.getElementById('home')?.scrollIntoView({ behavior: 'smooth' })
    } else {
      navigate('/')
    }
  }

  const currentSection =
    location.pathname === '/work'
      ? 'work'
      : location.pathname === '/resume'
        ? 'resume'
        : activeSection

  return (
    <nav className={`fixed left-0 right-0 top-0 z-50 flex justify-center px-4 pt-4 md:pt-6 transition-transform duration-300 ${hidden ? '-translate-y-full' : 'translate-y-0'}`}>
      <div
        className={`inline-flex items-center rounded-full border border-white/10 bg-surface px-2 py-2 backdrop-blur-md transition-shadow duration-300 ${
          scrolled ? 'shadow-md shadow-black/10' : ''
        }`}
      >
        <Link
          to="/"
          onClick={handleHomeClick}
          className="group relative flex h-9 w-9 shrink-0 items-center justify-center rounded-full transition-transform duration-300 hover:scale-110"
        >
          <span className="absolute inset-0 rounded-full bg-[linear-gradient(270deg,#89AACC_0%,#4E85BF_100%)] p-[1.5px]">
            <span className="flex h-full w-full items-center justify-center rounded-full bg-bg">
              <span className="font-display text-[13px] italic">SR</span>
            </span>
          </span>
        </Link>

        <div className="mx-1 hidden h-5 w-px bg-stroke sm:block" />

        <div className="flex items-center">
          {NAV_LINKS.map((link) => {
            const isActive = currentSection === link.section
            const isHome = link.section === 'home'

            if (isHome) {
              return (
                <a
                  key={link.label}
                  href="/"
                  onClick={handleHomeClick}
                  className={`rounded-full px-3 py-1.5 text-xs transition-colors sm:px-4 sm:py-2 sm:text-sm ${
                    isActive
                      ? 'bg-stroke/50 text-text-primary'
                      : 'text-muted hover:bg-stroke/50 hover:text-text-primary'
                  }`}
                >
                  {link.label}
                </a>
              )
            }

            return (
              <Link
                key={link.label}
                to={link.href}
                className={`rounded-full px-3 py-1.5 text-xs transition-colors sm:px-4 sm:py-2 sm:text-sm ${
                  isActive
                    ? 'bg-stroke/50 text-text-primary'
                    : 'text-muted hover:bg-stroke/50 hover:text-text-primary'
                }`}
              >
                {link.label}
              </Link>
            )
          })}
        </div>

        <div className="mx-1 hidden h-5 w-px bg-stroke sm:block" />

        <a
          href="mailto:sinankrahman@gmail.com"
          className="group relative rounded-full px-3 py-1.5 text-xs sm:px-4 sm:py-2 sm:text-sm"
        >
          <span className="absolute inset-[-2px] rounded-full accent-gradient opacity-0 transition-opacity duration-300 group-hover:opacity-100" />
          <span className="relative flex items-center gap-1 rounded-full bg-surface px-1 backdrop-blur-md">
            Say hi <span className="text-muted">↗</span>
          </span>
        </a>
      </div>
    </nav>
  )
}
