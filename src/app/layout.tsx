import "@/lib/polyfill";
import type { Metadata } from "next";
import { Syne, Outfit, JetBrains_Mono } from "next/font/google";
import { ThemeProvider } from "@/components/layout/ThemeProvider";
import Script from "next/script";
import "./globals.css";
import { CookieConsent } from "@/components/layout/CookieConsent";
import { AdsenseVerification, AdsenseAutoAds } from "@/components/seo/AdsenseScript";
import { Analytics } from "@vercel/analytics/next";


const syne = Syne({
  variable: "--font-syne",
  subsets: ["latin"],
  display: "swap",
});

const outfit = Outfit({
  variable: "--font-outfit",
  subsets: ["latin"],
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  variable: "--font-jetbrains-mono",
  subsets: ["latin"],
  display: "swap",
});

export async function generateMetadata(): Promise<Metadata> {
  return {
    metadataBase: new URL("https://www.singulariti.in"),
    title: {
      default: "Free Browser Utility Tools | Singulariti",
      template: "%s | Singulariti",
    },
    description: "Fast, secure, browser-based utility tools designed for creators, developers, students and professionals. Zero uploads, absolute privacy.",
    applicationName: "Singulariti",
    manifest: "/manifest.webmanifest",
    icons: {
      icon: [
        { url: "/favicon.ico", sizes: "any" },
        { url: "/icon-48x48.png", sizes: "48x48", type: "image/png" },
        { url: "/icon-96x96.png", sizes: "96x96", type: "image/png" },
        { url: "/icon-192x192.png", sizes: "192x192", type: "image/png" },
        { url: "/icon.svg", type: "image/svg+xml" },
      ],
      shortcut: "/favicon.ico",
      apple: [
        { url: "/apple-touch-icon.png", sizes: "180x180", type: "image/png" },
      ],
    },
    authors: [{ name: "Singulariti", url: "https://www.singulariti.in" }],
    openGraph: {
      title: "Online Utility Tools for PDF, Image, Text, Code, SEO and Calculations | Singulariti",
      description: "Fast, secure, browser-based utility tools designed for creators, developers, students and professionals.",
      url: "https://www.singulariti.in",
      siteName: "Singulariti",
      locale: "en_US",
      type: "website",
    },
    twitter: {
      card: "summary_large_image",
      site: "@singulariti_in",
      creator: "@singulariti_in",
      title: "Online Utility Tools for PDF, Image, Text, Code, SEO and Calculations | Singulariti",
      description: "Fast, secure, browser-based utility tools designed for creators, developers, students and professionals.",
    },
    verification: {
      google: "pP-iBJEuqbqGuEA8zoxRm675DyStL_AVhrFuJrhSJWk",
    },
  };
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      suppressHydrationWarning
      className={`${syne.variable} ${outfit.variable} ${jetbrainsMono.variable} h-full antialiased`}
    >
      <head>
        <script
          dangerouslySetInnerHTML={{
            __html: `
              window.addEventListener('unhandledrejection', function(event) {
                var reason = event && event.reason;
                if (reason && (reason.type === 'cancelation' || reason.msg === 'operation is manually canceled' || reason.message === 'operation is manually canceled')) {
                  event.preventDefault();
                  event.stopImmediatePropagation();
                }
              }, { capture: true });
            `
          }}
        />
        {/* Google Consent Mode v2 (Strict AdSense & GA4 Compliance) */}
        <script
          dangerouslySetInnerHTML={{
            __html: `
              window.dataLayer = window.dataLayer || [];
              function gtag(){dataLayer.push(arguments);}
              (function() {
                var consent = null;
                try {
                  consent = localStorage.getItem('cookie-consent');
                } catch (e) {}
                var isDenied = consent === 'declined';
                var isAccepted = consent === 'accepted';
                gtag('consent', 'default', {
                  'ad_storage': isAccepted ? 'granted' : 'denied',
                  'ad_user_data': isAccepted ? 'granted' : 'denied',
                  'ad_personalization': isAccepted ? 'granted' : 'denied',
                  'analytics_storage': isAccepted ? 'granted' : 'denied',
                  'region': ['AT','BE','BG','HR','CY','CZ','DK','EE','FI','FR','DE','GR','HU','IS','IE','IT','LV','LI','LT','LU','MT','NL','NO','PL','PT','RO','SK','SI','ES','SE','GB','CH'],
                  'wait_for_update': 500
                });
                gtag('consent', 'default', {
                  'ad_storage': isDenied ? 'denied' : 'granted',
                  'ad_user_data': isDenied ? 'denied' : 'granted',
                  'ad_personalization': isDenied ? 'denied' : 'granted',
                  'analytics_storage': isDenied ? 'denied' : 'granted',
                  'wait_for_update': 500
                });
              })();
            `
          }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "WebSite",
              "name": "Singulariti",
              "alternateName": ["Singulariti Tools", "Singulariti Utility Tools", "Singulariti Web Tools"],
              "url": "https://www.singulariti.in",
              "description": "Free browser-based utility tools for PDF, image, text, developer, SEO, and calculator tasks.",
              "potentialAction": {
                "@type": "SearchAction",
                "target": {
                  "@type": "EntryPoint",
                  "urlTemplate": "https://www.singulariti.in/tools?q={search_term_string}"
                },
                "query-input": "required name=search_term_string"
              }
            })
          }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "Organization",
              "name": "Singulariti",
              "url": "https://www.singulariti.in",
              "logo": {
                "@type": "ImageObject",
                "url": "https://www.singulariti.in/singulariti-prism.svg",
                "width": 512,
                "height": 512
              },
              "description": "Singulariti offers free browser-based utility tools for PDF management, image compression, text formatting, developer encoding, and calculator tasks — all processed locally with zero uploads.",
              "foundingDate": "2026-06-06",
              "sameAs": [
                "https://x.com/singulariti_in",
                "https://www.instagram.com/singulariti.in",
                "https://www.youtube.com/@singulariti_in"
              ]
            })
          }}
        />
        <AdsenseVerification />
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link href="https://fonts.googleapis.com/css2?family=Alex+Brush&family=Cinzel:wght@400;600;700;800&family=EB+Garamond:ital,wght@0,400;0,600;1,400&family=Great+Vibes&family=Inter:wght@400;500;600;700&family=Montserrat:wght@400;600;700;800&family=Pinyon+Script&family=Playfair+Display:ital,wght@0,400;0,600;0,700;1,400&display=swap" rel="stylesheet" />

        <link rel="preconnect" href="https://www.googletagmanager.com" crossOrigin="anonymous" />
        <link rel="preconnect" href="https://www.google-analytics.com" crossOrigin="anonymous" />
        <link rel="preconnect" href="https://pagead2.googlesyndication.com" crossOrigin="anonymous" />
      </head>
      <body suppressHydrationWarning className="min-h-full flex flex-col font-sans bg-background text-foreground transition-colors duration-300">
        {/* Google Analytics 4 */}
        <Script
          src="https://www.googletagmanager.com/gtag/js?id=G-L34GDSVBFJ"
          strategy="lazyOnload"
        />
        <Script id="google-analytics" strategy="lazyOnload">
          {`
            window.dataLayer = window.dataLayer || [];
            function gtag(){dataLayer.push(arguments);}
            gtag('js', new Date());
            gtag('config', 'G-L34GDSVBFJ', {
              page_path: window.location.pathname,
            });
          `}
        </Script>
        <AdsenseAutoAds />
        <ThemeProvider>
          {children}
          <CookieConsent />
          <Analytics />
        </ThemeProvider>
      </body>
    </html>
  );
}
