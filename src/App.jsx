import Header from './components/Header'
import Hero from './components/Hero'
import About from './components/About'
import Categories from './components/Categories'
import SunFlowers from './components/SunFlowers'
import Gardening from './components/Gardening'
import Moments from './components/Moments'
import CallToAction from './components/CallToAction'
import Location from './components/Location'
import Footer from './components/Footer'
import { useReveal } from './hooks/useReveal'
import './components/Logo.css'

export default function App() {
  useReveal()
  return (
    <>
      <a className="skip-link" href="#conteudo">
        Pular para o conteúdo
      </a>
      <Header />
      <main id="conteudo">
        <Hero />
        <About />
        <Categories />
        <SunFlowers />
        <Gardening />
        <Moments />
        <CallToAction />
        <Location />
      </main>
      <Footer />
    </>
  )
}
