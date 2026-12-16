import Navbar from './components/Navbar'
import Hero from './components/Hero'
import Sobre from './components/Sobre'
import Especialidade from './components/Especialidade'
import Areas from './components/Areas'
import ComoTrabalho from './components/ComoTrabalho'
import Banner from './components/Banner'
import OndeAtuamos from './components/OndeAtuamos'
import Faq from './components/Faq'
import Contato from './components/Contato'
import Footer from './components/Footer'
import WhatsAppButton from './components/WhatsAppButton'
import Privacidade from './components/Privacidade'

// A seção <Artigos /> está pronta em components/Artigos.jsx, mas fica escondida
// até termos o blog com conteúdo real.

export default function App() {
  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <Sobre />
        <Especialidade />
        <Areas />
        <ComoTrabalho />
        <Banner />
        <OndeAtuamos />
        <Faq />
        <Contato />
      </main>
      <Footer />
      <WhatsAppButton />
      <Privacidade />
    </>
  )
}
