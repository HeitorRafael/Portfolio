const principles = [
  {
    title: 'Começo pela operação, não pela tela',
    text: 'Antes de desenhar solução, eu quero ver a fila, o retrabalho e onde o processo quebra. Foi assim na brigada, é assim no suporte a PDV e no levantamento de requisitos.',
  },
  {
    title: 'Priorizo por impacto e esforço',
    text: 'Nem tudo que é possível merece ser feito agora. Ordeno pelo que destrava a operação primeiro — e deixo o resto numa fila visível, como o board de projetos acima.',
  },
  {
    title: 'Métrica com contexto, ou não é métrica',
    text: 'Número sem rótulo vira vaidade. Acompanho volume, recorrência e tempo de resolução sabendo exatamente o que cada um mede — e o que não mede.',
  },
  {
    title: 'IA como método, declarado',
    text: 'Desenvolvo com apoio de IA para prototipar e validar rápido; a decisão de produto, a revisão e a responsabilidade pelo resultado são minhas. Transparência sobre o método é parte do trabalho.',
  },
];

const groups: { title: string; items: string[] }[] = [
  {
    title: 'Gestão e produto',
    items: ['Implantação de sistemas', 'Treinamento de equipes', 'Mapeamento de processos', 'Levantamento de requisitos', 'Priorização'],
  },
  {
    title: 'Operação',
    items: ['ERP e PDV', 'Suporte técnico', 'Certificado digital', 'Arquivos fiscais', 'Dashboards e relatórios'],
  },
  {
    title: 'Desenvolvimento',
    items: ['TypeScript', 'React', 'Node.js', 'PostgreSQL', 'Electron', 'APIs REST'],
  },
  {
    title: 'IA e automação',
    items: ['Automação de atendimento', 'n8n', 'Prototipação com IA', 'Inglês intermediário'],
  },
];

export default function Skills() {
  return (
    <section className="block" id="como-decido" aria-labelledby="decido-title">
      <div className="wrap">
        <div className="section-head reveal">
          <span className="section-num">[04]</span>
          <h2 id="decido-title">
            Como eu <em>decido</em>
          </h2>
        </div>
        <p className="section-intro reveal">
          Em vez de barra de porcentagem de habilidade, o que vale mostrar é critério: como eu
          escolho o que fazer, em que ordem, e como sei se funcionou.
        </p>
        <div className="decide-grid reveal">
          {principles.map((p, i) => (
            <article key={p.title}>
              <p className="decide-num">{String(i + 1).padStart(2, '0')}</p>
              <h3>{p.title}</h3>
              <p>{p.text}</p>
            </article>
          ))}
        </div>
        <div className="skill-groups reveal">
          {groups.map((g) => (
            <div key={g.title}>
              <h3>{g.title}</h3>
              <ul>
                {g.items.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
