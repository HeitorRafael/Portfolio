import Hero from '../components/Hero';
import About from '../components/About';
import { Cases, ProjectBoard } from '../components/Projects';
import Skills from '../components/Skills';
import { timeline } from '../data/portfolio';
import { useReveal } from '../hooks/useReveal';

export default function Home() {
  useReveal();
  return (
    <>
      <Hero />
      <About />
      <Cases />
      <ProjectBoard />
      <Skills />

      <section className="block" id="trajetoria" aria-labelledby="trajetoria-title">
        <div className="wrap">
          <div className="section-head reveal">
            <span className="section-num">[05]</span>
            <h2 id="trajetoria-title">
              Roadmap de <em>trajetória</em>
            </h2>
          </div>
          <p className="section-intro reveal">
            Da cozinha ao código sem apagar a cozinha: cada etapa virou uma competência de gestão
            que uso hoje.
          </p>
          <ol className="roadmap reveal">
            {timeline.map((item) => (
              <li key={`${item.period}-${item.title}`}>
                <p className="roadmap-period">{item.period}</p>
                <h3>{item.title}</h3>
                <p>{item.text}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="block" id="contato" aria-labelledby="contato-title">
        <div className="wrap">
          <div className="section-head reveal">
            <span className="section-num">[06]</span>
            <h2 id="contato-title">
              Vamos <em>conversar?</em>
            </h2>
          </div>
          <div className="contact-grid reveal">
            <p className="contact-note">
              Aberto a oportunidades em gestão e produto em tecnologia, implantação e automação —
              e a conversas honestas sobre operação que precisa virar produto. Respondo rápido.
            </p>
            <ul className="contact-links">
              <li>
                WhatsApp —{' '}
                <a
                  href="https://wa.me/5513994902633?text=Ol%C3%A1%2C%20Heitor!%20Vi%20seu%20portf%C3%B3lio%20e%20quero%20conversar."
                  target="_blank"
                  rel="noreferrer"
                >
                  (13) 99490-2633
                </a>
              </li>
              <li>
                E-mail —{' '}
                <a href="mailto:heitorbdelfino@gmail.com">heitorbdelfino@gmail.com</a>
              </li>
              <li>
                LinkedIn —{' '}
                <a
                  href="https://www.linkedin.com/in/heitor-rafael-bezerra-delfino-129760187/"
                  target="_blank"
                  rel="noreferrer"
                >
                  heitor-rafael-bezerra-delfino
                </a>
              </li>
              <li>
                GitHub —{' '}
                <a href="https://github.com/HeitorRafael" target="_blank" rel="noreferrer">
                  HeitorRafael
                </a>
              </li>
              <li>Praia Grande · SP — remoto, híbrido ou presencial acessível</li>
            </ul>
          </div>
        </div>
      </section>
    </>
  );
}
