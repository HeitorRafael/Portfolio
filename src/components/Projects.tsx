import { Link } from 'react-router-dom';
import { projects, statusColumns, type Project } from '../data/portfolio';

function Chips({ stack }: { stack: string[] }) {
  return (
    <ul className="chips" aria-label="Tecnologias">
      {stack.map((s) => (
        <li key={s}>{s}</li>
      ))}
    </ul>
  );
}

function ProjectLinks({ project }: { project: Project }) {
  return (
    <div className="case-links">
      {project.liveUrl && (
        <a href={project.liveUrl} target="_blank" rel="noreferrer">
          Abrir no ar ↗
        </a>
      )}
      {project.repoUrl && (
        <a href={project.repoUrl} target="_blank" rel="noreferrer">
          Código no GitHub ↗
        </a>
      )}
      <Link to={`/projetos/${project.slug}`}>Detalhes do case →</Link>
    </div>
  );
}

export function Cases() {
  const featured = projects.filter((p) => p.featured);
  return (
    <section className="block" id="cases" aria-labelledby="cases-title">
      <div className="wrap">
        <div className="section-head reveal">
          <span className="section-num">[02]</span>
          <h2 id="cases-title">
            Cases: problema → decisão → <em>estado</em>
          </h2>
        </div>
        <p className="section-intro reveal">
          Quatro projetos que mostram como eu penso gestão e produto: qual era o problema, o que eu
          decidi construir e em que estado real ele está. Sem porcentagem inventada.
        </p>
        {featured.map((p, i) => (
          <article className="case reveal" key={p.slug}>
            <div>
              <p className="case-index">CASE {String(i + 1).padStart(2, '0')}</p>
              <h3>{p.name}</h3>
              <p className="case-tagline">{p.tagline}</p>
              <span className={`status-pill status-${p.status}`}>{p.statusLabel}</span>
              {p.image && (
                <figure className="case-media">
                  <img
                    src={p.image}
                    alt={p.imageAlt ?? ''}
                    width={p.imageWidth}
                    height={p.imageHeight}
                    loading="lazy"
                  />
                </figure>
              )}
              <Chips stack={p.stack} />
              <ProjectLinks project={p} />
            </div>
            <div className="case-steps">
              <div>
                <h4>Problema</h4>
                <p>{p.problem}</p>
              </div>
              <div>
                <h4>Decisão</h4>
                <p>{p.decision}</p>
              </div>
              <div>
                <h4>Estado real</h4>
                <p>{p.state}</p>
              </div>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}

export function ProjectBoard() {
  return (
    <section className="block" id="projetos" aria-labelledby="projetos-title">
      <div className="wrap">
        <div className="section-head reveal">
          <span className="section-num">[03]</span>
          <h2 id="projetos-title">
            Board de <em>projetos</em>
          </h2>
        </div>
        <p className="section-intro reveal">
          Meu portfólio gerido como portfólio: cada projeto numa coluna honesta, com uma fila clara
          de finalização. Projeto só sobe de coluna quando está utilizável e documentado.
        </p>
        <div className="board">
          {statusColumns.map((col) => {
            const items = projects.filter((p) => p.status === col.id);
            return (
              <div className="board-col reveal" key={col.id}>
                <h3>
                  {col.title} <span className="board-count">{items.length}</span>
                </h3>
                <p>{col.hint}</p>
                {items.map((p) => (
                  <article className="board-card" key={p.slug}>
                    <h4>
                      <Link to={`/projetos/${p.slug}`}>{p.name}</Link>
                    </h4>
                    <p>{p.tagline}</p>
                    <Chips stack={p.stack.slice(0, 4)} />
                  </article>
                ))}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
