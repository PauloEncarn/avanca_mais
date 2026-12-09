import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Avança Mais | Administração",
  description: "Painel administrativo do programa Avança Mais.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="pt-BR">
      <body>{children}</body>
    </html>
  );
}
