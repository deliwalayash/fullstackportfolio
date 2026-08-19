import type { Metadata, Viewport } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
  display: "swap",
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
  display: "swap",
});

export const viewport: Viewport = {
  themeColor: "#07090e",
  colorScheme: "dark",
};

export const metadata: Metadata = {
  metadataBase: new URL("https://yashdeliwala.dev"),
  title: {
    default: "Yash Deliwala | React.js, Next.js & MERN Stack Developer",
    template: "%s | Yash Deliwala",
  },
  description:
    "Official Portfolio of Yash Deliwala — Full-Stack MERN & Next.js Developer specializing in React.js, TypeScript, Node.js, and REST APIs. 13+ years leadership.",
  keywords: [
    "Yash Deliwala",
    "React.js Developer",
    "Next.js Developer",
    "MERN Stack Developer",
    "Node.js Developer",
    "TypeScript Developer",
    "Full Stack Engineer",
    "Frontend Developer Surat",
    "Surat Web Developer",
    "Redux Toolkit Developer",
  ],
  authors: [{ name: "Yash Deliwala", url: "https://yashdeliwala.dev" }],
  creator: "Yash Deliwala",
  publisher: "Yash Deliwala",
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
  alternates: {
    canonical: "https://yashdeliwala.dev",
  },
  openGraph: {
    title: "Yash Deliwala | React.js, Next.js & MERN Stack Developer",
    description:
      "Results-driven React.js, Next.js, and Node.js Developer combining modern frontend speed, solid REST APIs, and 13+ years of business leadership.",
    url: "https://yashdeliwala.dev",
    siteName: "Yash Deliwala Portfolio",
    images: [
      {
        url: "/icon.png",
        width: 512,
        height: 512,
        alt: "Yash Deliwala - React.js & MERN Stack Developer",
      },
    ],
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Yash Deliwala | React.js, Next.js & MERN Stack Developer",
    description:
      "Full-Stack MERN Developer specializing in React.js, Next.js 16, TypeScript & Node.js.",
    images: ["/icon.png"],
    creator: "@yashdeliwala",
  },
  icons: {
    icon: [
      { url: "/icon.png", type: "image/png" },
      { url: "/favicon.ico" },
    ],
    shortcut: "/favicon.ico",
    apple: "/icon.png",
  },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Person",
      "@id": "https://yashdeliwala.dev/#person",
      name: "Yash Deliwala",
      jobTitle: "React.js & Full-Stack MERN Engineer",
      url: "https://yashdeliwala.dev",
      sameAs: [
        "https://www.linkedin.com/in/yash-deliwala/",
        "https://github.com/deliwalayash",
      ],
      knowsAbout: [
        "React.js",
        "Next.js",
        "TypeScript",
        "Node.js",
        "Express.js",
        "MongoDB",
        "Redux Toolkit",
        "REST APIs",
        "Full Stack Web Development",
      ],
      address: {
        "@type": "PostalAddress",
        addressLocality: "Surat",
        addressRegion: "Gujarat",
        addressCountry: "India",
      },
    },
    {
      "@type": "WebSite",
      "@id": "https://yashdeliwala.dev/#website",
      url: "https://yashdeliwala.dev",
      name: "Yash Deliwala Portfolio",
      publisher: {
        "@id": "https://yashdeliwala.dev/#person",
      },
    },
  ],
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased dark`}
    >
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </head>
      <body className="min-h-full flex flex-col bg-[#07090e] text-slate-100 selection:bg-sky-500 selection:text-slate-950">
        {children}
      </body>
    </html>
  );
}
