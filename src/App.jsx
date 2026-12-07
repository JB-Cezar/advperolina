import Navbar from './components/Navbar'
import Hero from './components/Hero'
import Sobre from './components/Sobre'
import AreasCarousel from './components/AreasCarousel'
import Diferenciais from './components/Diferenciais'
import Banner from './components/Banner'
import Artigos from './components/Artigos'
import Contato from './components/Contato'
import Footer from './components/Footer'
import WhatsAppButton from './components/WhatsAppButton'

export default function App() {
  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <Sobre />
        <AreasCarousel />
        <Diferenciais />
        <Banner />
        <Artigos />
        <Contato />
      </main>
      <Footer />
      <WhatsAppButton />
    </>
  )
}
