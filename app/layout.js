import "./globals.css";
import { site } from "@/lib/site";

const title = `${site.name} | Painting & Drywall in ${site.city}, ${site.state}`;
const description =
  `Family-owned residential painting and drywall in ${site.serviceArea}. Interior & exterior painting, cabinet refinishing, drywall repair, and light remodeling. Free quotes — call ${site.phoneDisplay}.`;

export const metadata = {
  metadataBase: new URL(site.url),
  title,
  description,
  alternates: { canonical: "/" },
  keywords: [
    "painter Tucson",
    "house painting Tucson",
    "interior painting Tucson",
    "exterior painting Tucson",
    "cabinet refinishing Tucson",
    "drywall repair Tucson",
    "Espinoza Drywall and Painting",
  ],
  openGraph: {
    type: "website",
    url: site.url,
    siteName: site.name,
    title,
    description,
  },
  twitter: {
    card: "summary_large_image",
    title,
    description,
  },
  robots: { index: true, follow: true },
};

export const viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#16223d",
};

function LocalBusinessSchema() {
  const data = {
    "@context": "https://schema.org",
    "@type": "HomeAndConstructionBusiness",
    name: site.name,
    description,
    telephone: site.phoneDisplay,
    email: site.email,
    url: site.url,
    areaServed: site.areas.map((a) => ({ "@type": "City", name: a })),
    address: {
      "@type": "PostalAddress",
      addressLocality: site.city,
      addressRegion: site.state,
      addressCountry: "US",
    },
  };
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data) }}
    />
  );
}

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>
        {children}
        <LocalBusinessSchema />
      </body>
    </html>
  );
}
