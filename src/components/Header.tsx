import { Link } from 'react-router-dom';

const links = [
  { href: '/#operacao', label: 'Operação' },
  { href: '/#cases', label: 'Cases' },
  { href: '/#projetos', label: 'Projetos' },
  { href: '/#como-decido', label: 'Como decido' },
  { href: '/#trajetoria', label: 'Trajetória' },
  { href: '/#contato', label: 'Contato' },
];

export default function Header() {
  return (
    <header className="site-header">
      <div className="wrap header-inner">
        <Link className="brand" to="/" aria-label="Heitor Delfino — início">
          HEITOR<span>.</span>DELFINO
        </Link>
        <nav className="main-nav" aria-label="Navegação principal">
          {links.map((l) => (
            <a key={l.href} href={l.href}>
              {l.label}
            </a>
          ))}
        </nav>
      </div>
    </header>
  );
}
