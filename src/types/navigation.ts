export interface NavItem {
  label: string;
  href: string;
}

export interface ValueItem {
  id: string;
  title: string;
  description: string;
  iconName: "users" | "shield-check" | "heart-handshake" | "sparkles" | "flame" | "home";
}

export interface TeamMember {
  id: string;
  name: string;
  role: string;
  bio: string;
  isPlaceholder?: boolean;
  photoLabel: string;
}

export interface MissionHistoryData {
  eyebrow: string;
  title: string;
  location: string;
  lead: string;
  pillars: {
    title: string;
    description: string;
  }[];
  historyBlock: {
    badge: string;
    title: string;
    description: string;
    statusNote: string;
  };
}

export interface BeyondMatData {
  eyebrow: string;
  title: string;
  subtitle: string;
  closingStatement: string;
  values: ValueItem[];
}

export interface TeamData {
  eyebrow: string;
  title: string;
  subtitle: string;
  members: TeamMember[];
}

export interface AchievementPillar {
  id: string;
  title: string;
  description: string;
  iconName: "trophy" | "shield-check" | "award" | "users";
}

export interface AchievementMilestoneSlot {
  id: string;
  tag: string;
  title: string;
  description: string;
}

export interface AchievementsData {
  eyebrow: string;
  title: string;
  subtitle: string;
  pillars: AchievementPillar[];
  recordsHeader: {
    badge: string;
    title: string;
    description: string;
  };
  milestoneSlots: AchievementMilestoneSlot[];
}

export type GalleryCategoryId = "treinamentos" | "nossa-equipe" | "competicoes-conquistas";

export interface GalleryItem {
  id: string;
  title: string;
  caption: string;
  aspectLabel: string;
}

export interface GalleryCategory {
  id: GalleryCategoryId;
  label: string;
  description: string;
  items: GalleryItem[];
}

export interface GalleryData {
  eyebrow: string;
  title: string;
  subtitle: string;
  categories: GalleryCategory[];
}

export interface SupportWayItem {
  id: string;
  title: string;
  description: string;
  iconName: "heart-handshake" | "shirt" | "building-2" | "hand-helping";
}

export interface SupportData {
  eyebrow: string;
  title: string;
  subtitle: string;
  familiesCard: {
    badge: string;
    title: string;
    description: string;
    notice: string;
    ctaLabel: string;
    whatsappHref: string;
  };
  supportersCard: {
    badge: string;
    title: string;
    description: string;
    ways: SupportWayItem[];
    ctaLabel: string;
    whatsappHref: string;
  };
}

export interface ContactData {
  eyebrow: string;
  title: string;
  subtitle: string;
  whatsapp: {
    label: string;
    display: string;
    href: string;
    note: string;
  };
  email: {
    label: string;
    display: string;
    href: string;
  };
  instagram: {
    label: string;
    handle: string;
    href: string;
  };
  address: {
    label: string;
    street: string;
    neighborhoodCity: string;
    mapsLabel: string;
    mapsHref: string;
  };
}

export interface FooterData {
  institutionalLine: string;
  cnpj: string;
  quickLinks: NavItem[];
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
  missionHistory: MissionHistoryData;
  beyondMat: BeyondMatData;
  team: TeamData;
  achievements: AchievementsData;
  gallery: GalleryData;
  support: SupportData;
  contact: ContactData;
  footer: FooterData;
}
