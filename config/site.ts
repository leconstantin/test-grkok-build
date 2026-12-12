const siteUrl = process.env.NEXT_PUBLIC_SITE_URL;
export const siteConfig = {
  description: "Shop all designer clothes in one place.",
  keywords: ["RwemaHouse", "designer clothes", "fashion", "online store"],
  links: {
    email: "mailto:rwemahouse@gmail.com",
    github: "https://github.com/Rwemahouse",
    instagram: "https://www.instagram.com/rwemahouse/",
    linkedin: "https://www.linkedin.com/company/rwemahouse",
    tiktok: "https://www.tiktok.com/@Rwemahouse",
    twitter: "https://x.com/rwemahouse",
    whatsapp: "https://wa.me/250798811779",
  },
  name: "RwemaHouse",
  ogImage: "http://rwemahouse.com/opengraph-image.png",
  url: siteUrl || "https://rwemahouse.com",
};

export const META_THEME_COLORS = {
  dark: "#000000",
  light: "#ffffff",
};
