import { faq } from '../data/site'

// Marcação schema.org FAQPage para o Google
const schema = {
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  mainEntity: faq.map((f) => ({
    '@type': 'Question',
    name: f.p,
    acceptedAnswer: { '@type': 'Answer', text: f.r },
  })),
}

export default function Faq() {
  return (
    <section id="faq" className="section faq">
      <div className="container faq__inner">
        <div className="section__head">
          <p className="eyebrow">Dúvidas</p>
          <h2>Perguntas frequentes</h2>
        </div>
        {faq.map((f, i) => (
          <details key={f.p} className="faq__item" open={i === 0}>
            <summary>{f.p}</summary>
            <p>{f.r}</p>
          </details>
        ))}
        <script type="application/ld+json">{JSON.stringify(schema)}</script>
      </div>
    </section>
  )
}
