'use client'

import { useState, useEffect } from 'react'

export function Header() {
  const [activeLink, setActiveLink] = useState('inicio')

  useEffect(() => {
    const handleScroll = () => {
      const sections = ['inicio', 'servicos', 'portfolio', 'contato', 'sobre']
      const scrollPosition = window.scrollY + 100

      for (const section of sections) {
        const element = document.getElementById(section)
        if (element) {
          const { offsetTop, offsetHeight } = element
          if (scrollPosition >= offsetTop && scrollPosition < offsetTop + offsetHeight) {
            setActiveLink(section)
            break
          }
        }
      }
    }

    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  return (
    <header className="fixed top-0 left-0 right-0 z-50 flex items-center justify-between px-[5%] py-6 bg-slate-950/75 backdrop-blur-md border-b border-blue-500/10">
      <div className="text-3xl font-black tracking-tighter">
        Jr_<span className="text-blue-400 italic">edtis</span>
      </div>

      <nav className="hidden md:flex gap-8 items-center text-sm font-semibold">
        {['inicio', 'servicos', 'portfolio', 'sobre', 'depoimentos', 'contato'].map((item) => (
          <a
            key={item}
            href={`#${item}`}
            className={`opacity-90 transition-colors ${
              activeLink === item ? 'text-blue-400' : 'hover:text-blue-400'
            }`}
            onClick={() => setActiveLink(item)}
          >
            {item.charAt(0).toUpperCase() + item.slice(1)}
          </a>
        ))}
      </nav>

      <a
        href="#contato"
        className="hidden md:inline-block px-6 py-3 border border-blue-400/50 rounded-lg font-bold text-sm text-white hover:bg-blue-400/10 transition-all hover:-translate-y-0.5 hover:shadow-lg hover:shadow-blue-500/30"
      >
        Solicitar Orçamento ↗
      </a>
    </header>
  )
}
