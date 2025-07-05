import type { Metadata } from "next";
import { Inter, JetBrains_Mono } from "next/font/google";
import "./globals.css";
import { Navigation } from "@/components/layout/navigation";
import { Footer } from "@/components/layout/footer";
import { ThemeProvider } from "@/components/providers/theme-provider";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
});

const jetbrainsMono = JetBrains_Mono({
  variable: "--font-jetbrains-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Krishnpal Singh Chouhan - Engineering Manager & AI Expert",
  description: "Technical leader with 13+ years of experience in full-stack development and AI-driven solutions. Engineering Manager specializing in team leadership, system architecture, and productivity optimization.",
  keywords: [
    "Engineering Manager",
    "Full Stack Developer", 
    "AI Expert",
    "Technical Leader",
    "TypeScript",
    "JavaScript",
    "React",
    "Angular",
    "Node.js",
    "Python",
    "Team Management",
    "System Architecture"
  ],
  authors: [{ name: "Krishnpal Singh Chouhan" }],
  creator: "Krishnpal Singh Chouhan",
  openGraph: {
    type: "website",
    locale: "en_US",
    url: "https://krishnpal.com",
    title: "Krishnpal Singh Chouhan - Engineering Manager & AI Expert",
    description: "Technical leader with 13+ years of experience building and scaling engineering teams. Expert in AI-driven development workflows and system architecture.",
    siteName: "Krishnpal Singh Chouhan Portfolio",
    images: [
      {
        url: "/og-image.jpg",
        width: 1200,
        height: 630,
        alt: "Krishnpal Singh Chouhan - Engineering Manager",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Krishnpal Singh Chouhan - Engineering Manager & AI Expert",
    description: "Technical leader with 13+ years of experience in full-stack development and AI-driven solutions.",
    images: ["/og-image.jpg"],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  verification: {
    google: "your-google-verification-code",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <link rel="manifest" href="/manifest.json" />
        <meta name="theme-color" content="#000000" />
        <link rel="apple-touch-icon" href="/icons/icon-192x192.png" />
      </head>
      <body
        className={`${inter.variable} ${jetbrainsMono.variable} antialiased`}
      >
        <ThemeProvider
          attribute="class"
          defaultTheme="dark"
          enableSystem
          disableTransitionOnChange
        >
          <div className="relative flex min-h-screen flex-col">
            <Navigation />
            <main className="flex-1">
              {children}
            </main>
            <Footer />
          </div>
        </ThemeProvider>
      </body>
    </html>
  );
}
