import type { SiteConfig } from "@/types/navigation";

export const siteConfig: SiteConfig = {
  name: "Projeto Social Sylvio Silva",
  shortName: "Sylvio Silva",
  subtitle: "Projeto Social • Brazilian Jiu-Jitsu",
  slogan: "UM TIME. UMA FAMÍLIA.",
  heroPhrase: "Para muitos, o chão é o fim. Para nós, é só o começo.",
  heroDescription:
    "Formando cidadãos dentro e fora do tatame através da disciplina, do respeito e da força coletiva do Jiu-Jitsu.",
  navItems: [
    { label: "Início", href: "#inicio" },
    { label: "O Projeto", href: "#sobre" },
    { label: "Jiu-Jitsu", href: "#modalidades" },
    { label: "Impacto", href: "#impacto" },
    { label: "Contato", href: "#contato" },
  ],
  ctaLabel: "Apoiar o Projeto",
  ctaHref: "#contato",
};
