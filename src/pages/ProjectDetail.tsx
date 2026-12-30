import { Link, useParams } from 'react-router-dom';
import { projects } from '../data/portfolio';
import { useReveal } from '../hooks/useReveal';

export default function ProjectDetail() {
  useReveal();
  const { slug } = useParams();
  const project = projects.find((p) => p.slug === slug);

  if (!project) {
    return (
      <section className="detail">
        <div className="wrap">
          <p className="eyebrow">404</p>
          <h1>Projeto não encontrado</h1>
          <p className="section-intro">
            Esse endereço não corresponde a nenhum projeto do board.{' '}
            <Link to="/#projetos">Voltar para os projetos</Link>
          </p>
        </div>
      </section>
    );
  }

  return (
    <section className="detail">
      <div className="wrap">
        <Link className="back-link" to="/#projetos">
          ← Board de projetos
        </Link>
        <h1>{project.name}</h1>
        <p className="case-tagline">{project.tagline}</p>
        <span className={`status-pill status-${project.status}`}>{project.statusLabel}</span>
        {project.image && (
          <figure className="case-media">
            <img
              src={project.image}
              alt={project.imageAlt ?? ''}
              width={project.imageWidth}
              height={project.imageHeight}
            />
          </figure>
        )}
        <div className="case-steps">
          <div>
            <h4>Problema</h4>
            <p>{project.problem}</p>
          </div>
          <div>
            <h4>Decisão</h4>
            <p>{project.decision}</p>
          </div>
          <div>
            <h4>Estado real</h4>
            <p>{project.state}</p>
          </div>
        </div>
        <ul className="chips" aria-label="Tecnologias">
          {project.stack.map((s) => (
            <li key={s}>{s}</li>
          ))}
        </ul>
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
        </div>
      </div>
    </section>
  );
}
