import { Contact } from './components/contact'
import { Experience } from './components/experience'
import { Hero } from './components/hero'
import { Invaders } from './components/invaders'
import { Results } from './components/results'

export default function App() {
  return (
    <>
      <Hero />
      <main>
        <Results />
        <Experience />
        <Invaders />
      </main>
      <Contact />
    </>
  )
}
