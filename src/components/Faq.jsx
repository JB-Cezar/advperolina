import { faq } from '../data/site'

export default function Faq() {
  return (
    <section id="faq" className="section faq">
      <div className="container faq__inner">
        <div className="section__head">
          <p className="eyebrow">Perguntas frequentes</p>
          <h2>Tire suas dúvidas</h2>
        </div>
        {faq.map((f) => (
          <details key={f.p} className="faq__item">
            <summary>{f.p}</summary>
            <p>{f.r}</p>
          </details>
        ))}
      </div>
    </section>
  )
}
