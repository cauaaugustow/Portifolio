import type { Metadata, Viewport } from "next";
import { Inter, JetBrains_Mono } from "next/font/google";
import { ThemeProvider } from "@/components/ThemeProvider";
import { PROFILE } from "@/data/portfolio";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-jetbrains-mono",
  display: "swap",
});

export const metadata: Metadata = {
  title: `${PROFILE.name} — ${PROFILE.role}`,
  description: PROFILE.subheadline,
  keywords: [
    "Cauã Augusto",
    "Desenvolvedor Full-Stack",
    "TypeScript",
    "React",
    "Next.js",
    "Node.js",
    "Express",
    "REST API",
    "Prisma",
    "PostgreSQL",
    "MySQL",
    "Docker",
    "Kotlin",
    "Spring Boot",
  ],
  authors: [{ name: PROFILE.name, url: PROFILE.links.github }],
  openGraph: {
    type: "website",
    locale: "pt_BR",
    title: `${PROFILE.name} — ${PROFILE.role}`,
    description: PROFILE.subheadline,
    siteName: `${PROFILE.name} Portfolio`,
  },
  robots: {
    index: true,
    follow: true,
  },
};

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: dark)", color: "#09090B" },
    { media: "(prefers-color-scheme: light)", color: "#FAFAFA" },
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="pt-BR"
      className={`dark ${inter.variable} ${jetbrainsMono.variable}`}
      suppressHydrationWarning
    >
      <body className="min-h-screen bg-[#FAFAFA] font-sans text-zinc-950 antialiased dark:bg-[#09090B] dark:text-zinc-50">
        <ThemeProvider>{children}</ThemeProvider>
      </body>
    </html>
  );
}
