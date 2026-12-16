import Navbar from './components/Navbar'
import Hero from './components/Hero'
import Sobre from './components/Sobre'
import Areas from './components/Areas'
import ComoTrabalho from './components/ComoTrabalho'
import VisualLaw from './components/VisualLaw'
import OndeAtuamos from './components/OndeAtuamos'
import Faq from './components/Faq'
import Contato from './components/Contato'
import Footer from './components/Footer'
import WhatsAppButton from './components/WhatsAppButton'
import Politicas from './components/Politicas'
import CookieBanner from './components/CookieBanner'

// Seção 07 · Artigos: está pronta em components/Artigos.jsx, mas o modelo pede para
// publicar só com os textos completos. Para ativar: importe e coloque <Artigos />
// depois de <OndeAtuamos /> e adicione o link "Artigos" no Navbar e no Footer.

export default function App() {
  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <Sobre />
        <Areas />
        <ComoTrabalho />
        <VisualLaw />
        <OndeAtuamos />
        <Faq />
        <Contato />
      </main>
      <Footer />
      <WhatsAppButton />
      <CookieBanner />
      <Politicas />
    </>
  )
}
