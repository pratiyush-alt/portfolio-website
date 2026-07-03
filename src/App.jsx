import { useEffect, useState } from 'react'
import Cursor from './components/Cursor'
import Background from './components/Background'
import Nav from './components/Nav'
import Hero from './components/Hero'
import Experience from './components/Experience'
import Projects from './components/Projects'
import Skills from './components/Skills'
import Education from './components/Education'
import Footer from './components/Footer'
import CommandPalette from './components/CommandPalette'
import { sections } from './data'
import './App.css'

export default function App() {
  const [active, setActive] = useState('experience')
  const [filter, setFilter] = useState(null)
  const [paletteOpen, setPaletteOpen] = useState(false)

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) setActive(entry.target.id)
        })
      },
      { rootMargin: '-40% 0px -50% 0px', threshold: 0 }
    )
    sections.forEach((s) => {
      const el = document.getElementById(s.id)
      if (el) observer.observe(el)
    })
    return () => observer.disconnect()
  }, [])

  useEffect(() => {
    const onKey = (e) => {
      if (e.key === '/' && !paletteOpen) {
        const tag = document.activeElement?.tagName
        if (tag === 'INPUT' || tag === 'TEXTAREA') return
        e.preventDefault()
        setPaletteOpen(true)
      }
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [paletteOpen])

  return (
    <>
      <Background />
      <Cursor />
      <div className="page">
        <Nav active={active} onOpenPalette={() => setPaletteOpen(true)} />
        <Hero />
        <Experience />
        <Projects filter={filter} onClearFilter={() => setFilter(null)} />
        <Skills filter={filter} onSetFilter={setFilter} />
        <Education />
        <Footer />
      </div>
      <CommandPalette open={paletteOpen} onClose={() => setPaletteOpen(false)} />
    </>
  )
}
