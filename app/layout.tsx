import type { Metadata } from "next";
import "./globals.css";
import Providers from "@/components/providers";
import { siteConfig } from "@/config/site";

export const metadata: Metadata = {
  authors: [
    {
      name: "Lecon",
      url: "https://founder.rathon-rw.com",
    },
    {
      name: "Rathon",
      url: "https://rathon-rw.com",
    },
  ],
  creator: "Lecon",
  description: siteConfig.description,
  icons: {
    icon: "/favicon.ico",
  },
  keywords: siteConfig.keywords,
  metadataBase: new URL(siteConfig.url),
  openGraph: {
    description: siteConfig.description,
    images: [
      {
        alt: siteConfig.name,
        height: 630,
        url: `${siteConfig.ogImage}`,
        width: 1200,
      },
    ],
    locale: "en_US",
    siteName: siteConfig.name,
    title: siteConfig.name,
    type: "website",
  },
  title: {
    default: `${siteConfig.name}: Shop with Us`,
    template: `%s | ${siteConfig.name}`,
  },
  twitter: {
    card: "summary_large_image",
    creator: "@lecon",
    description: siteConfig.description,
    images: [`${siteConfig.ogImage}`],
    title: `${siteConfig.name}: Shop with Us`,
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html className={"h-full antialiased"} lang="en" suppressHydrationWarning>
      <body className="flex min-h-full flex-col">
        <Providers>{children}</Providers>
      </body>
    </html>
  );
}
