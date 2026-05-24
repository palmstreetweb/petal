// Single source of truth for core business details
export interface SocialLink {
  name: string;
  href: string;
}

export interface BrandPalette {
  accent: string;
  onAccent: string;
  bg: string;
  ink: string;
  inkMuted: string;
}

export interface BusinessDetails {
  name: string;
  tagline: string;
  email: string;
  phone: string;
  address: string;
  url: string;
  hours: string[];
  socials: SocialLink[];
  brand: BrandPalette;
}

export const business: BusinessDetails = {
  name: "Petal",
  tagline: "A botanical design studio for slow weddings and quiet weeks.",
  email: "studio@petal.palmstreetweb.design",
  phone: "(415) 555-0133",
  address: "Studio 4, 1810 Tennessee Street, Dogpatch, San Francisco, CA",
  url: "https://petal.palmstreetweb.design",
  hours: [
    "Studio visits  ·  By appointment",
    "Tuesday – Saturday  ·  10am – 4pm",
    "Sunday & Monday  ·  Quiet days",
  ],
  socials: [
    { name: "Instagram", href: "https://instagram.com/petal.studio" },
    { name: "Pinterest", href: "https://pinterest.com/petalstudio" },
    { name: "Letter", href: "#letter" },
  ],
  brand: {
    // Sun-warmed petals on cream
    accent: "#D67F95",
    onAccent: "#FFF8F2",
    bg: "#FBF4EB",
    ink: "#3E2F2A",
    inkMuted: "#7A6961",
  },
};
