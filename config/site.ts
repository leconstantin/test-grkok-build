const siteUrl = process.env.NEXT_PUBLIC_SITE_URL;

export const siteConfig = {
  description:
    "Modern visitor management, digital guest check-in, and front-desk security software.",
  keywords: [
    "Passly",
    "visitor management",
    "visitor attendance",
    "guest check-in",
    "digital sign-in",
    "visitor pass",
    "front desk software",
    "SaaS",
  ],
  links: {
    email: "mailto:hello@passly.app",
    github: "https://github.com",
    instagram: "https://instagram.com",
    linkedin: "https://linkedin.com",
    tiktok: "https://tiktok.com",
    twitter: "https://x.com",
    whatsapp: "https://wa.me",
  },
  name: "Passly",
  ogImage: `${siteUrl || "https://passly.app"}/opengraph-image.png`,
  url: siteUrl || "https://passly.app",
};

export const META_THEME_COLORS = {
  dark: "#000000",
  light: "#ffffff",
};
