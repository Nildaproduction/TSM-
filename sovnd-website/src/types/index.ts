export interface NavItem {
  label: string;
  href: string;
}

export interface StatItem {
  value: string;
  suffix: string;
  label: string;
}

export interface ServiceItem {
  num: string;
  name: string;
  description: string;
}

export interface NewsItem {
  tag: string;
  title: string;
  date: string;
  gradient: string;
  icon: string;
  featured?: boolean;
}

export interface ArtistItem {
  name: string;
  role: string;
  gradient: string;
}

export interface PricingTier {
  name: string;
  price: string;
  period: string;
  description: string;
  features: string[];
  featured?: boolean;
  cta: string;
}

export interface Release {
  name: string;
  type: string;
  tracks: number;
  date: string;
  streams: string;
  revenue: string;
  status: "live" | "review" | "draft";
  gradient: string;
}
