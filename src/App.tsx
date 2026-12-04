import { About } from '@/components/About'
import { Contact, Footer } from '@/components/Contact'
import { Experience } from '@/components/Experience'
import { Hero } from '@/components/Hero'
import { Marquee } from '@/components/Marquee'
import { Nav } from '@/components/Nav'
import { OpenSource } from '@/components/OpenSource'
import { Research } from '@/components/Research'
import { Work } from '@/components/Work'

export default function App() {
  return (
    <div className="noise relative min-h-[100dvh]">
      <a
        href="#work"
        className="fixed left-4 top-4 z-[70] -translate-y-24 rounded-md bg-mint px-4 py-2 text-sm font-medium text-[#04110c] transition-transform focus:translate-y-0"
      >
        Skip to selected work
      </a>

      <Nav />

      <main>
        <Hero />
        <Marquee />
        <About />
        <Work />
        <Experience />
        <Research />
        <OpenSource />
        <Contact />
      </main>

      <Footer />
    </div>
  )
}
