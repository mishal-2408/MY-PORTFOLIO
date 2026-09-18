import type { Metadata } from "next";
import { Space_Grotesk, Inter, JetBrains_Mono } from "next/font/google";
import "./globals.css";

const spaceGrotesk = Space_Grotesk({
  variable: "--font-display",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
});

const inter = Inter({
  variable: "--font-sans",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
});

const jetbrainsMono = JetBrains_Mono({
  variable: "--font-mono",
  subsets: ["latin"],
  weight: ["400", "500", "600"],
});

export const metadata: Metadata = {
  title: "Mishal S | B.Tech AI & ML | Aspiring Software Engineer",
  description:
    "Engineering portfolio of Mishal S, a 3rd-year B.Tech Artificial Intelligence & Machine Learning student and aspiring Software Engineer. Curious by nature, exploring ideas and turning them into working solutions.",
  keywords: [
    "Mishal S",
    "Software Engineer",
    "AI & ML Engineer",
    "Full-Stack Developer",
    "B.Tech AI & ML",
    "Portfolio",
    "Next.js",
    "TypeScript",
  ],
  authors: [{ name: "Mishal S" }],
  creator: "Mishal S",
  openGraph: {
    type: "website",
    locale: "en_US",
    url: "https://mishal-portfolio.dev",
    title: "Mishal S | Aspiring Software Engineer & AI/ML Student",
    description:
      "Engineering portfolio showcasing projects, technical skills, achievements, and experience in modern software engineering and artificial intelligence.",
    siteName: "Mishal S Engineering Portfolio",
  },
  twitter: {
    card: "summary_large_image",
    title: "Mishal S | Aspiring Software Engineer",
    description:
      "Engineering portfolio showcasing projects, technical skills, achievements, and experience in modern software engineering and artificial intelligence.",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      lang="en"
      className={`${spaceGrotesk.variable} ${inter.variable} ${jetbrainsMono.variable} scroll-smooth dark`}
    >
      <body className="min-h-screen bg-[#030305] text-[#ededef] font-sans antialiased selection:bg-cyan-500/30 selection:text-cyan-200">
        {children}
      </body>
    </html>
  );
}
