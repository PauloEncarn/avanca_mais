"use client";

import Link from "next/link";
import { useState } from "react";

const questions = [
  { question: "Uma pizza foi dividida em 4 partes iguais. Você comeu 1 parte. Que fração da pizza você comeu?", options: ["1/2", "1/4", "3/4"], answer: "1/4", hint: "O número de partes que você comeu fica em cima." },
  { question: "Qual desenho representa a metade de um todo?", options: ["1/3", "1/2", "2/3"], answer: "1/2", hint: "Metade significa dividir em duas partes iguais." },
];

export default function FractionsLesson() {
  const [step, setStep] = useState(0); const [selected, setSelected] = useState<string | null>(null); const [checked, setChecked] = useState(false); const [correct, setCorrect] = useState(0); const done = step === questions.length; const current = questions[step];
  function check() { if (!selected) return; setChecked(true); if (selected === current.answer) setCorrect((value) => value + 1); }
  function next() { setSelected(null); setChecked(false); setStep((value) => value + 1); }
  if (done) return <main className="lesson-shell complete"><div className="complete-mark">✦</div><p className="eyebrow">LIÇÃO CONCLUÍDA</p><h1>Você avançou mais um pouco.</h1><p>Você acertou {correct} de {questions.length} atividades e praticou como frações aparecem no dia a dia.</p><Link href="/aprender" className="lesson-cta">Voltar para a trilha <span>→</span></Link></main>;
  const isCorrect = selected === current.answer;
  return <main className="lesson-shell"><header className="lesson-top"><Link href="/aprender" aria-label="Voltar à trilha">×</Link><div className="progress-track"><i style={{ width: `${((step + (checked ? 1 : 0)) / questions.length) * 100}%` }} /></div><span>{step + 1}/{questions.length}</span></header><section className="lesson-content"><p className="eyebrow">MATEMÁTICA • FRAÇÕES</p><div className="fraction-visual" aria-hidden="true"><span className="pizza-slice filled" /><span className="pizza-slice" /><span className="pizza-slice" /><span className="pizza-slice" /></div><h1>{current.question}</h1><div className="answers" role="radiogroup" aria-label="Alternativas">{current.options.map((option) => <button key={option} type="button" role="radio" aria-checked={selected === option} className={`${selected === option ? "selected" : ""} ${checked && option === current.answer ? "right" : ""} ${checked && selected === option && !isCorrect ? "wrong" : ""}`} onClick={() => !checked && setSelected(option)}>{option}</button>)}</div></section><footer className={`lesson-footer ${checked ? (isCorrect ? "success" : "retry") : ""}`}>{checked && <p><strong>{isCorrect ? "Isso!" : "Quase lá."}</strong> {isCorrect ? "Você identificou corretamente a parte da pizza." : current.hint}</p>}<button disabled={!selected} onClick={checked ? next : check}>{checked ? (step + 1 === questions.length ? "Concluir lição" : "Próxima atividade") : "Verificar"} <span>→</span></button></footer></main>;
}
