import type { Metadata } from "next";
import { Geist, Geist_Mono, Figtree } from "next/font/google";
import "./globals.css";
import { cn } from "@/lib/utils";
import { siteConfig } from "@/lib/site-config";
import Snowfall from "@/components/layout/Snowfall";

const figtree = Figtree({
  subsets: ["latin"],
  variable: "--font-sans",
});

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  metadataBase: new URL(siteConfig.domain),
  title: {
    default: `${siteConfig.name} | ${siteConfig.tagline}`,
    template: `%s | ${siteConfig.shortName}`,
  },
  description: siteConfig.description,
  keywords: [
    "Leo Club of Pannipitiya Metro Titans",
    "Leo Club Pannipitiya",
    "Pannipitiya Leo Club",
    "Leo Club Colombo",
    "Leo Clubs Sri Lanka",
    "Leo Clubs Sri Lanka",
    "youth volunteering Colombo",
    "youth volunteering Sri Lanka",
    "community service Colombo",
    "community service Sri Lanka",
    "Leoism Sri Lanka",
    "Lions Clubs International",
    "Pannipitiya Metro",
    "Leo Club Near Me",
    "Leo",
    "Leo Club",
  ],
  authors: [{ name: siteConfig.name }],
  creator: siteConfig.name,
  icons: {
    icon: [
      {
        url: "/images/logo.svg",
        type: "image/svg+xml",
      },
    ],
    apple: [
      {
        url: "/images/logo.svg",
      },
    ],
  },

  openGraph: {
    type: "website",
    locale: "en_LK",
    url: siteConfig.domain,
    siteName: siteConfig.name,
    title: `${siteConfig.name} | ${siteConfig.tagline}`,
    description: siteConfig.description,
    images: [
      {
        url: "/images/Thumbnail.png",
        width: 1200,
        height: 630,
        alt: siteConfig.name,
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: `${siteConfig.name} | ${siteConfig.tagline}`,
    description: siteConfig.description,
    images: ["/images/Thumbnail.png"],
  },
  alternates: {
    canonical: "/",
  },

  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
      "max-video-preview": -1,
    },
  },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "NGO",

  name: siteConfig.name,
  alternateName: siteConfig.shortName,
  url: siteConfig.domain,
  logo: `${siteConfig.domain}/images/logo.svg`,
  description: siteConfig.description,
  foundingDate: String(siteConfig.foundingYear),
  email: siteConfig.email,
  telephone: siteConfig.phone,

  areaServed: [
    {
      "@type": "City",
      name: "Colombo",
      containedInPlace: {
        "@type": "Country",
        name: "Sri Lanka",
      },
    },
    {
      "@type": "Place",
      name: "Pannipitiya",
      containedInPlace: {
        "@type": "Country",
        name: "Sri Lanka",
      },
    },
  ],

  sameAs: [
    siteConfig.social.facebook,
    siteConfig.social.instagram,
    siteConfig.social.linkedin,
  ],
  parentOrganization: {
    "@type": "Organization",
    name: "Lions Clubs International",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={cn(
        "h-full",
        "antialiased",
        geistSans.variable,
        geistMono.variable,
        "font-sans",
        figtree.variable
      )}
    >
      <body className="min-h-full flex flex-col">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(jsonLd),
          }}
        />

        <Snowfall />
        {children}
      </body>
    </html>
  );
}