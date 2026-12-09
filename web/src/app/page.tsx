const stats = [
  { value: "0", label: "estudantes ativos", tone: "blue" },
  { value: "0", label: "trilhas em andamento", tone: "orange" },
  { value: "—", label: "diagnóstico pendente", tone: "green" },
];

const steps = [
  ["01", "Conecte o Supabase", "Inclua as chaves locais em .env.local para ativar autenticação e banco de dados."],
  ["02", "Convide o time", "Cadastre quem vai administrar, lecionar, monitorar e acompanhar o programa."],
  ["03", "Prepare o piloto", "Defina escolas, turmas, habilidades e o diagnóstico inicial."],
];

export default function Home() {
  return (
    <main className="shell">
      <aside className="rail" aria-label="Navegação principal">
        <a className="brand" href="#top" aria-label="Avança Mais, início"><span className="brand-mark">A+</span><span>avança<br />mais</span></a>
        <nav>
          <a className="nav-item active" href="#visao">Visão geral</a><a className="nav-item" href="#pessoas">Pessoas</a><a className="nav-item" href="#aprendizagem">Aprendizagem</a><a className="nav-item" href="#relatorios">Relatórios</a>
        </nav>
        <div className="rail-note"><span className="signal" />Ambiente de preparação</div>
      </aside>
      <section className="workspace" id="top">
        <header className="topbar"><div><p className="eyebrow">ADMINISTRAÇÃO DO PROGRAMA</p><h1>Bom dia, Paulo.</h1></div><button className="profile" type="button" aria-label="Abrir perfil do administrador"><span>PE</span><i>Administrador</i></button></header>
        <section className="welcome" id="visao" aria-labelledby="welcome-title"><div className="welcome-copy"><p className="eyebrow">PRÓXIMO PASSO</p><h2 id="welcome-title">Seu piloto começa<br />por uma boa base.</h2><p>Organize as pessoas, conecte a base de dados e prepare as primeiras trilhas de aprendizagem.</p><button className="primary" type="button">Configurar programa <span aria-hidden="true">→</span></button></div><div className="pattern" aria-hidden="true"><span>+</span><span>×</span><span>÷</span><span>=</span></div></section>
        <section className="stat-grid" aria-label="Resumo do programa">{stats.map((stat) => <article className={`stat ${stat.tone}`} key={stat.label}><strong>{stat.value}</strong><p>{stat.label}</p></article>)}</section>
        <section className="setup" id="pessoas" aria-labelledby="setup-title"><div className="section-heading"><div><p className="eyebrow">PRIMEIRA CONFIGURAÇÃO</p><h2 id="setup-title">Coloque a operação em movimento</h2></div><span className="progress">0 de 3 concluídos</span></div><div className="steps">{steps.map(([number, title, description]) => <article className="step" key={number}><span className="step-number">{number}</span><h3>{title}</h3><p>{description}</p><button type="button">Começar <span aria-hidden="true">↗</span></button></article>)}</div></section>
        <section className="principle" id="aprendizagem"><p className="eyebrow">PRINCÍPIO DO AVANÇA MAIS</p><p>“Aprender bem não é acompanhar o mesmo ritmo: é ter o apoio certo, no momento certo.”</p></section>
      </section>
    </main>
  );
}
