import type { StatItem, ServiceItem, NewsItem, ArtistItem, PricingTier, Release } from "@/types";

export const NAV_LINKS = [
  { label: "Services", href: "#services" },
  { label: "About", href: "#about" },
  { label: "News", href: "#news" },
  { label: "Contact", href: "#contact" },
];

export const STATS: StatItem[] = [
  { value: "150", suffix: "+", label: "Streaming platforms & digital stores worldwide" },
  { value: "98", suffix: "%", label: "Royalty share kept by artists on Label Plan" },
  { value: "48", suffix: "h", label: "Average delivery time to all major platforms" },
  { value: "180", suffix: "+", label: "Countries and territories reached globally" },
];

export const SERVICES: ServiceItem[] = [
  {
    num: "01",
    name: "Global Distribution",
    description:
      "Deliver your music to 150+ platforms in 180+ countries in as little as 48 hours. Spotify, Apple, YouTube, TikTok, Boomplay, Audiomack and more.",
  },
  {
    num: "02",
    name: "Publishing & Rights Management",
    description:
      "Register compositions, collect mechanical royalties, manage ISRC codes, and protect your catalog across all territories globally.",
  },
  {
    num: "03",
    name: "Label & Roster Management",
    description:
      "Manage multiple artists under one label account. Set custom royalty splits, generate statements, and track every artist's performance independently.",
  },
  {
    num: "04",
    name: "Marketing & Amplifier",
    description:
      "Playlist pitching, Spotify pre-save campaigns, smart links, TikTok promotion, and social media content tools all built into your dashboard.",
  },
  {
    num: "05",
    name: "Analytics & Business Intelligence",
    description:
      "Real-time streams, daily trends, per-platform and per-territory breakdowns, audience demographics — data that actually helps you make decisions.",
  },
];

export const NEWS_ITEMS: NewsItem[] = [
  {
    tag: "Platform Update",
    title: "SOVND Amplifier Now Supports TikTok Shop & Instagram Reels Direct Monetization",
    date: "May 8, 2026 · 3 min read",
    gradient: "linear-gradient(160deg, #1a0505 0%, #3d0a00 40%, #0d0d1a 100%)",
    icon: "♪",
    featured: true,
  },
  {
    tag: "Analytics",
    title: "Real-Time Daily Trends Now Available for All Plans",
    date: "Apr 28, 2026",
    gradient: "linear-gradient(135deg, #0a1a0a, #001a1a)",
    icon: "📊",
  },
  {
    tag: "Payouts",
    title: "Faster Payouts: Weekly Withdrawals Coming This Summer",
    date: "Apr 15, 2026",
    gradient: "linear-gradient(135deg, #1a1a0a, #1a0a00)",
    icon: "💰",
  },
  {
    tag: "Marketing",
    title: "How Tiki Ziki Hit 1M Streams Using SOVND Amplifier",
    date: "Mar 30, 2026",
    gradient: "linear-gradient(135deg, #0a0a1a, #150a1a)",
    icon: "🎯",
  },
  {
    tag: "Expansion",
    title: "SOVND Launches African Market Initiative — 20 New Platforms",
    date: "Mar 12, 2026",
    gradient: "linear-gradient(135deg, #1a0505, #0a001a)",
    icon: "🌍",
  },
];

export const ARTISTS: ArtistItem[] = [
  { name: "Tiki Ziki", role: "Artist · Label Owner", gradient: "linear-gradient(160deg,#2d0a00,#0a0020,#001a10)" },
  { name: "Nova Sounds", role: "Independent Label", gradient: "linear-gradient(160deg,#001a2d,#200020,#1a1a00)" },
  { name: "Kai Rivers", role: "Singer / Songwriter", gradient: "linear-gradient(160deg,#1a0020,#002d1a,#200a00)" },
  { name: "Frequency Labs", role: "Music Manager", gradient: "linear-gradient(160deg,#002020,#1a1a00,#200020)" },
  { name: "Solara", role: "Artist · Producer", gradient: "linear-gradient(160deg,#20000a,#001020,#0a2000)" },
];

export const PLATFORMS = [
  "Spotify", "Apple Music", "YouTube Music", "TikTok",
  "Deezer", "Tidal", "Amazon Music", "Boomplay", "Audiomack", "Beatport",
];

export const PRICING_TIERS: PricingTier[] = [
  {
    name: "Artist",
    price: "$9",
    period: "/mo",
    description: "For independent artists",
    features: [
      "Unlimited releases",
      "150+ platforms",
      "Keep 95% royalties",
      "Basic analytics",
      "Smart links",
      "Email support",
    ],
    cta: "Request Access",
  },
  {
    name: "Label",
    price: "$29",
    period: "/mo",
    description: "For labels & managers",
    features: [
      "Unlimited artists & releases",
      "150+ platforms",
      "Keep 98% royalties",
      "Advanced analytics",
      "Royalty split management",
      "Priority support",
    ],
    featured: true,
    cta: "Request Access",
  },
  {
    name: "Enterprise",
    price: "Custom",
    period: "",
    description: "For major operations",
    features: [
      "Custom contract terms",
      "Dedicated account manager",
      "100% royalties kept",
      "White-label options",
      "Publishing admin",
      "24/7 direct support",
    ],
    cta: "Contact Us",
  },
];

export const RELEASES: Release[] = [
  { name: "Midnight Echo", type: "Single", tracks: 1, date: "May 1, 2026", streams: "241,882", revenue: "$820.40", status: "live", gradient: "linear-gradient(135deg,#ff5c1a,#3d8bff)" },
  { name: "Neon Drift EP", type: "EP", tracks: 4, date: "Apr 15, 2026", streams: "1,100,240", revenue: "$3,240.10", status: "live", gradient: "linear-gradient(135deg,#1affa0,#a855f7)" },
  { name: "Solar Drift", type: "Album", tracks: 10, date: "Pending", streams: "—", revenue: "—", status: "review", gradient: "linear-gradient(135deg,#fbbf24,#ff5c1a)" },
  { name: "Golden Hour", type: "Single", tracks: 1, date: "Mar 10, 2026", streams: "620,400", revenue: "$2,100.00", status: "live", gradient: "linear-gradient(135deg,#fbbf24,#ff5c1a)" },
  { name: "Fade Away", type: "Single", tracks: 1, date: "Feb 20, 2026", streams: "180,000", revenue: "$440.20", status: "live", gradient: "linear-gradient(135deg,#3d8bff,#1affa0)" },
  { name: "Dreamstate", type: "EP", tracks: 5, date: "Jan 5, 2026", streams: "90,000", revenue: "$320.00", status: "live", gradient: "linear-gradient(135deg,#a855f7,#3d8bff)" },
  { name: "Untitled Vol.2", type: "Album", tracks: 12, date: "—", streams: "—", revenue: "—", status: "draft", gradient: "linear-gradient(135deg,#555,#333)" },
];
