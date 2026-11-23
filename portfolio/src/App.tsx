import { Route, Routes } from 'react-router-dom'
import './App.css'
import Header from './components/layout/Header'
import Footer from './components/ui/Footer'
import About from './components/sections/About'
import Hero from './components/sections/Hero'
import ProjectStats from './components/sections/ProjectStats'
import Projects from './components/sections/Projects'
import TechStack from './components/sections/TechStack'
import ProjectPage from './pages/ProjectPage'

function Home() {
  return (
    <main>
      <div className="flex min-h-[calc(100svh-4rem)] flex-col">
        <Hero />
        <ProjectStats />
      </div>
      <About />
      <TechStack />
      <Projects />
    </main>
  )
}

export default function App() {
  return (
    <>
      <Header />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/projects/:slug" element={<ProjectPage />} />
      </Routes>
      <Footer />
    </>
  )
}
