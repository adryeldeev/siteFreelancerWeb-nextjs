import type { Metadata } from "next";
import { Inter, Space_Grotesk, Poppins } from "next/font/google";
import { GoogleTagManager } from "@next/third-parties/google";
import "./globals.css";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
});

const spaceGrotesk = Space_Grotesk({
  variable: "--font-space-grotesk",
  subsets: ["latin"],
});

const poppins = Poppins({
  variable: "--font-poppins",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
});

const siteName = "Adryel Web Studio";
const siteUrl = process.env.NEXT_PUBLIC_SITE_URL ?? "https://www.adryelweb.com.br";
const siteDescription =
  "Criação de sites para ortopedistas e clínicas de ortopedia, com SEO local e conformidade com as regras de publicidade médica do CFM.";

  
export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: "Adryel Web Studio | Sites Profissionais que Lotam sua Agenda",
    template: `%s | ${siteName}`,
  },
  description: siteDescription,
  alternates: {
    canonical: "/",
  },
  openGraph: {
    type: "website",
    locale: "pt_BR",
    siteName,
    title: "Adryel Web Studio | Sites Profissionais que Lotam sua Agenda",
    description: siteDescription,
    url: "/",
    images: [
      {
        url: "/opengraph-image",
        width: 1200,
        height: 630,
        alt: "Adryel Web Studio",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Adryel Web Studio | Sites Profissionais que Lotam sua Agenda",
    description: siteDescription,
    images: ["/twitter-image"],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-video-preview": -1,
      "max-snippet": -1,
    },
  },
  category: "technology",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="pt-BR"
      className={`${inter.variable} ${spaceGrotesk.variable} ${poppins.variable} h-full antialiased`}
    >
      <GoogleTagManager gtmId="GTM-5DV7JJ4W" />
      <body className="min-h-full flex flex-col">
        <noscript>
          <iframe
            src="https://www.googletagmanager.com/ns.html?id=GTM-5DV7JJ4W"
            height="0"
            width="0"
            style={{ display: "none", visibility: "hidden" }}
          />
        </noscript>
        {children}
      </body>
    </html>
  );
}
