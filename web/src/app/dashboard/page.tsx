import { redirect } from "next/navigation";
import Link from "next/link";
import { createClient } from "@/lib/supabase/server";

export const instant = false;

export default async function Dashboard() {
  const supabase = await createClient(); const { data: { user } } = await supabase.auth.getUser(); if (!user) redirect("/");
  const { data: profile } = await supabase.from("profiles").select("full_name, role").eq("id", user.id).single(); const name = profile?.full_name || user.email?.split("@")[0] || "pessoa";
  return <main className="dashboard-shell"><header><Link className="brand dark" href="/dashboard"><span className="brand-mark">A+</span><span>avança<br />mais</span></Link><form action="/auth/signout" method="post"><button type="submit">Sair</button></form></header><section className="dashboard-hero"><p className="eyebrow">PAINEL DO PROGRAMA</p><h1>Olá, {name}.</h1><p>Seu ambiente está pronto. O próximo passo é organizar as pessoas que participarão do piloto.</p><span className="role-label">{profile?.role || "perfil em configuração"}</span></section><section className="dashboard-next"><p className="eyebrow">EXPERIÊNCIA DO ESTUDANTE</p><h2>Veja a primeira trilha.</h2><p>Uma experiência curta, clara e motivadora para manter cada estudante em movimento.</p><Link className="student-link" href="/aprender">Abrir trilha do estudante <span>→</span></Link></section></main>;
}
