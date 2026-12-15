import type { Metadata } from "next";
import { JetBrains_Mono, Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";
import { PwaRegistration } from "@/components/layout/pwa-registration";
import { ScrollReveal } from "@/components/layout/scroll-reveal";
import { site } from "@/data/site";

const plusJakartaSans = Plus_Jakarta_Sans({
  subsets: ["latin"],
  variable: "--font-jakarta",
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-jetbrains",
  display: "swap",
});

const themeInitializationScript = `
  (() => {
    try {
      const savedTheme = localStorage.getItem("portfolio-theme");
      const systemTheme = window.matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light";
      document.documentElement.dataset.theme = savedTheme === "light" || savedTheme === "dark" ? savedTheme : systemTheme;
    } catch {
      document.documentElement.dataset.theme = "dark";
    }
  })();
`;

const siteTitle = `${site.name} — ${site.role}`;
const siteDescription = `${site.name} is a ${site.role} building web and mobile products with Next.js, React, Express, MySQL, Spring Boot, PostgreSQL, and React Native.`;

export const metadata: Metadata = {
  title: {
    default: siteTitle,
    template: `%s | ${site.name}`,
  },
  description: siteDescription,
  openGraph: {
    title: siteTitle,
    description: siteDescription,
    type: "website",
    locale: "en_US",
  },
  twitter: {
    card: "summary_large_image",
    title: siteTitle,
    description: siteDescription,
  },
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html
      lang="en"
      className={`${plusJakartaSans.variable} ${jetbrainsMono.variable}`}
      suppressHydrationWarning
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeInitializationScript }} />
      </head>
      <body>
        {children}
        <ScrollReveal />
        <PwaRegistration />
      </body>
    </html>
  );
}
