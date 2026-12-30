export default function Hero() {
  return (
    <section className="hero" aria-label="Apresentação">
      <div className="wrap hero-grid">
        <div>
          <p className="eyebrow">Praia Grande · SP — operação → decisão → produto</p>
          <h1>
            Heitor <em>Delfino</em>
          </h1>
          <p className="hero-lead">
            Leio a operação, priorizo o problema e construo a solução — com a disciplina de quem
            passou 10 anos comandando cozinha e hoje implanta ERP/PDV em loja de verdade.
          </p>
          <p className="hero-sub">
            Suporte e implantação na GenPac, tecnólogo em ADS (FATEC, 2026) e projetos próprios
            desenvolvidos com IA como método declarado. Meu rumo é gestão e produto em tecnologia:
            este portfólio mostra a evidência, sem inflar título.
          </p>
          <div className="hero-ctas">
            <a className="btn btn-primary" href="#cases">
              Ver os cases
            </a>
            <a
              className="btn btn-ghost"
              href="https://wa.me/5513994902633?text=Ol%C3%A1%2C%20Heitor!%20Vi%20seu%20portf%C3%B3lio%20e%20quero%20conversar."
              target="_blank"
              rel="noreferrer"
            >
              Conversar no WhatsApp
            </a>
          </div>
        </div>
        <figure className="hero-photo">
          <img
            src="/images/heitor.svg"
            alt="Heitor Delfino"
            width={750}
            height={1000}
            fetchPriority="high"
          />
          <figcaption>
            <span>Fig. 01 — H. R. B. Delfino</span>
            <span>Gestão · Produto · IA</span>
          </figcaption>
        </figure>
      </div>
    </section>
  );
}
