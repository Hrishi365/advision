import type {Metadata} from 'next';
import './globals.css';
import { Toaster } from "@/components/ui/toaster";
import SplashScreen from "@/components/layout/SplashScreen";

export const metadata: Metadata = {
  title: 'Outdoor Advertising Agency in Northeast India | Billboards & OOH Media – AM Communication',
  description: 'AM Communication provides billboards, outdoor media, and advertising solutions across Northeast India. Contact us for OOH media planning and execution.',
  keywords: 'Outdoor Advertising in Northeast India, Billboard Advertising in Guwahati, Billboard Advertising in Northeast India, OOH Media Agency in Northeast India, Transit Advertising Guwahati',
  viewport: 'width=device-width, initial-scale=1',
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "AdvertisingAgency",
    "name": "AM Communication",
    "address": {
      "@type": "PostalAddress",
      "streetAddress": "H.NO. 35, Dr. RP Road, Dispur, Last Gate",
      "addressLocality": "Guwahati",
      "addressRegion": "Assam",
      "postalCode": "781006",
      "addressCountry": "IN"
    },
    "telephone": "98644-26061",
    "url": "https://amcom.co.in",
    "email": "marketing@amcom.co.in",
    "description": "Premier Out-of-Home (OOH) advertising agency providing billboards and transit media solutions across Northeast India."
  };

  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link href="https://fonts.googleapis.com/css2?family=Poppins:wght@400;500;600;700&display=swap" rel="stylesheet" />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
        {/* Anti-flash script for splash screen */}
        <script
          dangerouslySetInnerHTML={{
            __html: `
              (function() {
                try {
                  if (sessionStorage.getItem('amcom-splash-seen')) {
                    document.documentElement.classList.add('splash-seen');
                  }
                } catch (e) {}
              })();
            `,
          }}
        />
      </head>
      <body className="font-body antialiased">
        <SplashScreen />
        {children}
        <Toaster />
      </body>
    </html>
  );
}
