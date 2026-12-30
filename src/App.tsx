import { lazy, Suspense } from 'react';
import { Routes, Route, Link } from 'react-router-dom';
import Header from './components/Header';
import Home from './pages/Home';

const ProjectDetail = lazy(() => import('./pages/ProjectDetail'));

function NotFound() {
  return (
    <section className="detail">
      <div className="wrap">
        <p className="eyebrow">404</p>
        <h1>Página não encontrada</h1>
        <p className="section-intro">
          O endereço mudou ou nunca existiu. <Link to="/">Voltar para o início</Link>
        </p>
      </div>
    </section>
  );
}

export default function App() {
  return (
    <>
      <a className="skip-link" href="#conteudo">
        Pular para o conteúdo
      </a>
      <div className="grain" aria-hidden="true" />
      <Header />
      <main id="conteudo">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route
            path="/projetos/:slug"
            element={
              <Suspense fallback={<p className="wrap detail">Carregando…</p>}>
                <ProjectDetail />
              </Suspense>
            }
          />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </main>
      <footer className="wrap site-footer">
        <span>© 2026 Heitor Delfino — Praia Grande · SP</span>
        <span>Operação → decisão → produto · IA como método</span>
      </footer>
    </>
  );
}
