"use client";

import { FormEvent, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { createClient } from "@/lib/supabase/browser";

export default function LoginPage() {
  const router = useRouter();
  const [mode, setMode] = useState<"login" | "signup">("login");
  const [message, setMessage] = useState("");
  const [loading, setLoading] = useState(false);
  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault(); setLoading(true); setMessage("");
    const form = new FormData(event.currentTarget); const email = String(form.get("email")); const password = String(form.get("password")); const supabase = createClient();
    if (mode === "signup") {
      const { error } = await supabase.auth.signUp({ email, password, options: { data: { full_name: String(form.get("fullName")) } } });
      setMessage(error ? error.message : "Conta criada. Confira seu e-mail para confirmar o acesso.");
    } else { const { error } = await supabase.auth.signInWithPassword({ email, password }); if (error) setMessage(error.message); else router.replace("/dashboard"); }
    setLoading(false);
  }
  return <main className="auth-shell"><section className="auth-story"><Link className="brand" href="/"><span className="brand-mark">A+</span><span>avança<br />mais</span></Link><div><p className="eyebrow">APRENDER COM APOIO</p><h1>Todo avanço<br />começa com<br /><em>uma chance.</em></h1><p>Uma plataforma de reforço feita para aproximar estudante, escola e aprendizagem.</p></div><small>Português • Matemática • Inclusão</small></section><section className="auth-form-area"><div className="auth-form"><p className="eyebrow">ACESSO À PLATAFORMA</p><h2>{mode === "login" ? "Que bom ter você aqui." : "Vamos começar."}</h2><p className="auth-intro">{mode === "login" ? "Entre para acompanhar o que importa no aprendizado." : "Crie sua conta para acessar o ambiente do programa."}</p><form onSubmit={submit}><label htmlFor="email">E-mail</label><input id="email" name="email" type="email" autoComplete="email" required placeholder="voce@exemplo.com" />{mode === "signup" && <><label htmlFor="fullName">Nome completo</label><input id="fullName" name="fullName" autoComplete="name" required placeholder="Seu nome" /></>}<label htmlFor="password">Senha</label><input id="password" name="password" type="password" autoComplete={mode === "login" ? "current-password" : "new-password"} minLength={6} required placeholder="Mínimo de 6 caracteres" />{message && <p className="form-message" role="status">{message}</p>}<button className="auth-submit" disabled={loading} type="submit">{loading ? "Aguarde..." : mode === "login" ? "Entrar" : "Criar conta"} <span aria-hidden="true">→</span></button></form><button className="mode-toggle" type="button" onClick={() => { setMode(mode === "login" ? "signup" : "login"); setMessage(""); }}>{mode === "login" ? "Ainda não tem conta? Criar acesso" : "Já tem conta? Entrar"}</button></div></section></main>;
}
