import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import { ThemeProvider } from "@/components/theme-provider";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "FT Search",
  description: "Monitoramento em tempo real da disponibilidade dos laboratórios da FT Unicamp. Saiba quais salas estão livres agora.",
  keywords: ["Unicamp", "FT", "Faculdade de Tecnologia", "Laboratórios", "Salas", "Limeira", "Disponibilidade"],
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#ffffff" },
    { media: "(prefers-color-scheme: dark)", color: "#09090b" },
  ],
  openGraph: {
    title: "FT Search",
    description: "Monitoramento em tempo real da disponibilidade dos laboratórios da FT Unicamp.",
    url: "https://ftsearcher.vercel.app",
    siteName: "FT Search",
    locale: "pt_BR",
    type: "website",
    images: [
      {
        url: "https://sistemas.ft.unicamp.br/salas/images/unicamp_logo.png",
        height: 630,
        alt: "FT Labs Preview",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "FT Labs | Status das Salas",
    description: "Pesquise rapidamente a disponibilidade de laboratórios livres na FT Unicamp.",
    creator: "@marcelomeloni_",
  },
  icons: {
    icon: "/favicon.ico",
    apple: "/favicon.ico",
  },
  manifest: "/manifest.json",
  appleWebApp: {
    capable: true,
    title: "FT Labs",
    statusBarStyle: "default",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="pt-BR"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
      suppressHydrationWarning
    >
      <body className="min-h-full flex flex-col bg-white dark:bg-zinc-950 text-zinc-900 dark:text-zinc-50">
        <ThemeProvider
          attribute="class"
          defaultTheme="system"
          enableSystem
          disableTransitionOnChange
        >
          {children}
        </ThemeProvider>
      </body>
    </html>
  );
}
