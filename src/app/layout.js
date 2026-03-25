import "../styles/globals.scss";

import Modal from "@/components/core/Modal/Modal";
import Providers from "@/components/Providers";

const BASE_URL = "https://dextrlabs.com";

export const metadata = {
  // Title template so inner pages auto-get " | Dextrlabs" suffix
  title: {
    default: "Dextrlabs — Custom Software, Web3 & AI Development Company",
    template: "%s | Dextrlabs",
  },
  description:
    "Dextrlabs partners with startups, enterprises & institutions to design, build and scale web products, mobile apps, SaaS, AI solutions, blockchain systems and enterprise software.",
  keywords: [
    "custom software development",
    "web development services",
    "enterprise software solutions",
    "AI software development",
    "web3 development company",
    "blockchain solutions",
    "smart contract development",
    "saas product development",
    "fintech software development",
    "ecommerce app development",
    "cloud application development",
    "digital transformation solutions",
    "full stack development",
    "mobile app development",
    "product engineering",
    "Dextrlabs",
  ],
  authors: [{ name: "Dextrlabs Team", url: BASE_URL }],
  creator: "Dextrlabs",
  publisher: "Dextrlabs",
  metadataBase: new URL(BASE_URL),
  // Canonical URL
  alternates: {
    canonical: "/",
  },
  // Robots — allow full indexing
  robots: {
    index: true,
    follow: true,
    nocache: false,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
      "max-video-preview": -1,
    },
  },
  icons: {
    icon: [
      { url: "/favicon.ico" },
      { url: "/favicon-16x16.png", sizes: "16x16", type: "image/png" },
      { url: "/favicon-32x32.png", sizes: "32x32", type: "image/png" },
    ],
    apple: "/apple-touch-icon.png",
  },
  // Open Graph
  openGraph: {
    title: "Dextrlabs — Custom Software, Web3 & AI Development Company",
    description:
      "We design, build and scale web products, mobile apps, SaaS, AI solutions, blockchain systems and enterprise software. One partner. Every layer of digital.",
    url: BASE_URL,
    siteName: "Dextrlabs",
    images: [
      {
        url: `${BASE_URL}/meta-logo.png`,
        width: 1200,
        height: 630,
        alt: "Dextrlabs — Custom Software, Web3 & AI Development",
      },
    ],
    locale: "en_US",
    type: "website",
  },
  // Twitter / X
  twitter: {
    card: "summary_large_image",
    title: "Dextrlabs — Custom Software, Web3 & AI Development Company",
    description:
      "We design, build and scale web products, mobile apps, SaaS, AI solutions, blockchain systems and enterprise software.",
    creator: "@dextr_labs",
    site: "@dextr_labs",
    images: [`${BASE_URL}/meta-logo.png`],
  },
  // Verification placeholders — fill in when you have these
  // verification: {
  //   google: "YOUR_GOOGLE_SEARCH_CONSOLE_TOKEN",
  //   yandex: "YOUR_YANDEX_TOKEN",
  // },
  other: {
    "linkedin:owner": "Dextrlabs",
    "article:author": "Dextrlabs Team",
    "article:publisher": BASE_URL,
  },
};

// JSON-LD structured data for Organisation + Website
const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Organization",
      "@id": `${BASE_URL}/#organization`,
      name: "Dextrlabs",
      url: BASE_URL,
      logo: {
        "@type": "ImageObject",
        url: `${BASE_URL}/meta-logo.png`,
        width: 1200,
        height: 630,
      },
      sameAs: [
        "https://twitter.com/dextr_labs",
        "https://www.linkedin.com/company/dextrlabs",
      ],
      description:
        "Custom software development company specialising in Web3, AI, SaaS and enterprise solutions.",
    },
    {
      "@type": "WebSite",
      "@id": `${BASE_URL}/#website`,
      url: BASE_URL,
      name: "Dextrlabs",
      publisher: { "@id": `${BASE_URL}/#organization` },
      potentialAction: {
        "@type": "SearchAction",
        target: {
          "@type": "EntryPoint",
          urlTemplate: `${BASE_URL}/?q={search_term_string}`,
        },
        "query-input": "required name=search_term_string",
      },
    },
  ],
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <head>
        {/* Preconnect to external origins for faster resource loading */}
        <link rel="preconnect" href="https://prod.spline.design" />
        <link rel="dns-prefetch" href="https://prod.spline.design" />
        {/* Preload critical above-the-fold assets */}
        <link rel="preload" href="/ds-logo.svg" as="image" type="image/svg+xml" />
        <link rel="preload" href="/img/svg/anime_bg.svg" as="image" type="image/svg+xml" />
        {/* JSON-LD structured data */}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </head>
      <body>
        <Providers>
          {children}
          <Modal />
        </Providers>
      </body>
    </html>
  );
}
