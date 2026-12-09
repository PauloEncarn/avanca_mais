"use client";

import Link from "next/link";
import { useState } from "react";

const lessons = [
  { title: "Boas-vindas", detail: "Conheça sua trilha", state: "done", icon: "✦" },
  { title: "Frações no dia a dia", detail: "Matemática • 8 min", state: "next", icon: "½" },
  { title: "Ler para compreender", detail: "Português • 10 min", state: "locked", icon: "Aa" },
  { title: "Desafio da semana", detail: "Misture o que aprendeu", state: "locked", icon: "?" },
];

export default function LearnPage() {
  const [started, setStarted] = useState(false);
  return <main className="learn-shell"><header className="learn-top"><Link className="brand dark" href="/dashboard"><span className="brand-mark">A+</span><span>avança<br />mais</span></Link><div className="streak"><span aria-hidden="true">✦</span><strong>3</strong><small>dias em movimento</small></div><div className="learn-avatar" aria-label="Perfil de estudante">AM</div></header>
    <section className="learn-hero"><div><p>HOJE É UM BOM DIA PARA AVANÇAR</p><h1>Uma etapa de cada vez.</h1><span>Você já construiu uma sequência de 3 dias.</span></div><div className="hero-shapes" aria-hidden="true"><i>+</i><i>÷</i><i>×</i></div></section>
    <div className="learn-grid"><section className="trail"><div className="trail-heading"><div><p className="eyebrow">SUA TRILHA</p><h2>Fundamentos em movimento</h2></div><span>1 de 4</span></div><div className="trail-line" aria-hidden="true" />{lessons.map((lesson) => <article className={`lesson ${lesson.state}`} key={lesson.title}><div className="lesson-node">{lesson.icon}</div><div><h3>{lesson.title}</h3><p>{lesson.detail}</p></div>{lesson.state === "next" ? <button onClick={() => setStarted(true)}>{started ? "Em andamento" : "Começar"} <span>→</span></button> : <span className="lesson-status">{lesson.state === "done" ? "Concluída" : "Em breve"}</span>}</article>)}</section>
      <aside className="learn-side"><section className="weekly"><p className="eyebrow">SEU RITMO</p><h2>15 min</h2><p>de estudo nesta semana</p><div className="week-dots" aria-label="Três de sete dias estudados"><span /><span /><span /><i /><i /><i /><i /></div></section><section className="tip"><span>💡</span><div><strong>Lembrete de estudo</strong><p>Atividades curtas ajudam você a manter o foco.</p></div></section></aside></div>
  </main>;
}
