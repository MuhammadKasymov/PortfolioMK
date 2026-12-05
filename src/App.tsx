import { useLayoutEffect, useState } from 'react'
import { Footer } from './components/layout/Footer'
import { Header } from './components/layout/Header'
import { About } from './components/sections/About'
import { Contact } from './components/sections/Contact'
import { Education } from './components/sections/Education'
import { Experience } from './components/sections/Experience'
import { Hero } from './components/sections/Hero'
import { Skills } from './components/sections/Skills'
import { Work } from './components/sections/Work'

type Theme = 'light' | 'dark'

function getTheme(): Theme {
  try {
    const saved = localStorage.getItem('portfolio-theme')
    if (saved === 'dark' || saved === 'light') return saved
  } catch {
    // The theme can still follow system preferences when storage is disabled.
  }
  return matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light'
}

export function App() {
  const [theme, setTheme] = useState(getTheme)

  useLayoutEffect(() => {
    document.documentElement.dataset.theme = theme
  }, [theme])

  function toggleTheme() {
    const next = theme === 'light' ? 'dark' : 'light'
    setTheme(next)
    try {
      localStorage.setItem('portfolio-theme', next)
    } catch {
      // A storage error does not prevent switching themes for this visit.
    }
  }

  return (
    <div id="top">
      <a className="skip-link" href="#main">Перейти к содержанию</a>
      <Header isDark={theme === 'dark'} toggleTheme={toggleTheme} />
      <main id="main">
        <Hero />
        <About />
        <Skills />
        <Experience />
        <Work />
        <Education />
        <Contact />
      </main>
      <Footer />
    </div>
  )
}
