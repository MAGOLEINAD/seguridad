import type { Metadata } from "next";
import { Inter } from "next/font/google";
import Script from "next/script";
import "./globals.css";
import { Header } from "@/components/layout/header";
import { Footer } from "@/components/layout/footer";
import { WhatsAppButton } from "@/components/layout/whatsapp-button";
import { ServicioDrawerProvider } from "@/components/sections/servicio-drawer";
import { ThemeProvider } from "@/components/theme-provider";
import { empresa, siteUrl } from "@/lib/constants";
import { localBusinessJsonLd } from "@/lib/seo";

const gaId = process.env.NEXT_PUBLIC_GA_ID;

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: `${empresa.nombre} | Seguridad electrónica en Buenos Aires`,
    template: `%s | ${empresa.nombre}`,
  },
  description: empresa.descripcion,
  keywords: [
    "seguridad electrónica Buenos Aires",
    "cámaras de seguridad",
    "alarmas",
    "control de accesos",
    "cerraduras inteligentes",
  ],
  authors: [{ name: empresa.nombre }],
  openGraph: {
    type: "website",
    locale: "es_AR",
    siteName: empresa.nombre,
  },
  verification: process.env.GOOGLE_SITE_VERIFICATION
    ? { google: process.env.GOOGLE_SITE_VERIFICATION }
    : undefined,
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="es-AR"
      className={`${inter.variable} h-full antialiased`}
      suppressHydrationWarning
    >
      <body className="flex min-h-full flex-col">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(localBusinessJsonLd()) }}
        />
        <ThemeProvider attribute="class" defaultTheme="system" enableSystem>
          <ServicioDrawerProvider>
            <Header />
            <main className="flex-1">{children}</main>
            <Footer />
            <WhatsAppButton />
          </ServicioDrawerProvider>
        </ThemeProvider>
        {gaId && (
          <>
            <Script
              src={`https://www.googletagmanager.com/gtag/js?id=${gaId}`}
              strategy="afterInteractive"
            />
            <Script id="ga4-init" strategy="afterInteractive">
              {`
                window.dataLayer = window.dataLayer || [];
                function gtag(){dataLayer.push(arguments);}
                gtag('js', new Date());
                gtag('config', '${gaId}');
              `}
            </Script>
          </>
        )}
      </body>
    </html>
  );
}
