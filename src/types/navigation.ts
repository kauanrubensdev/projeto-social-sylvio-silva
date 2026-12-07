export interface NavItem {
  label: string;
  href: string;
}

export interface SiteConfig {
  name: string;
  shortName: string;
  subtitle: string;
  slogan: string;
  heroPhrase: string;
  heroDescription: string;
  navItems: NavItem[];
  ctaLabel: string;
  ctaHref: string;
}
