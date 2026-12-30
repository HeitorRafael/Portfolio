import { operationKpis } from '../data/portfolio';

export default function About() {
  return (
    <section className="block" id="operacao" aria-labelledby="operacao-title">
      <div className="wrap">
        <div className="section-head reveal">
          <span className="section-num">[01]</span>
          <h2 id="operacao-title">
            Painel de <em>operação</em>
          </h2>
        </div>
        <p className="section-intro reveal">
          Gestão, para mim, começa em número real e contexto honesto. Estes são os números da
          operação em que trabalho hoje — rotulados pelo que são, sem transformar tamanho de
          operação em feito pessoal.
        </p>

        <div className="dash reveal" role="group" aria-label="Indicadores reais da operação">
          <div className="dash-bar">
            <span>
              <strong>GenPac</strong> — ERP / PDV
            </span>
            <span>desde mar/2026</span>
            <span>Praia Grande · SP</span>
          </div>
          <div className="kpi-grid">
            {operationKpis.map((kpi) => (
              <div className="kpi" key={kpi.label}>
                <p className="kpi-value">
                  {kpi.value.replace('+', '')}
                  {kpi.value.includes('+') && <span>+</span>}
                </p>
                <p className="kpi-label">{kpi.label}</p>
                <p className="kpi-context">{kpi.context}</p>
              </div>
            ))}
          </div>
        </div>

        <div className="operation-notes reveal">
          <article>
            <h3>Implantação</h3>
            <p>
              Configuro máquinas e parâmetros, instalo certificado digital e faço instalações
              remotas. Em Suzano/SP, acompanhei a abertura de um cliente grande — 500+ clientes em
              6 horas — orientando caixas sem experiência no sistema.
            </p>
          </article>
          <article>
            <h3>Processo e autonomia</h3>
            <p>
              Envio arquivos fiscais às contabilidades e treino as lojas para fazerem esse envio
              sozinhas. Suporte bom é o que diminui o próximo chamado, não o que só apaga incêndio.
            </p>
          </article>
          <article>
            <h3>Leitura de produto</h3>
            <p>
              Cada chamado repetido é um sinal: de treinamento, de processo ou de produto. É dessa
              leitura — somada ao estágio em produto na Prefeitura e aos requisitos que levantei lá
              — que nascem os projetos abaixo.
            </p>
          </article>
        </div>
      </div>
    </section>
  );
}
