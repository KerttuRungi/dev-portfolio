import './App.css'
import Header from './components/layout/Header'
import About from './components/sections/About'
import Hero from './components/sections/Hero'
import ProjectStats from './components/sections/ProjectStats'
import Projects from './components/sections/Projects'

export default function App() {
  return (
    <>
      <Header />
      <main>
        <div className="flex min-h-[calc(100svh-4rem)] flex-col">
          <Hero />
          <ProjectStats />
        </div>
        <About />
        <Projects />
      </main>
    </>
  )
}
