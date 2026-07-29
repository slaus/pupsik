import "./globals.css";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import {
  PHONE_NUMBER,
  SITE_NAME,
  SITE_DESCRIPTION,
  SITE_KEYWORDS,
  SITE_URL,
} from "@/lib/constants";
import { readCategories, readSiteSettings } from "@/lib/data";
import MaintenancePage from "./maintenance/page";
import { headers } from "next/headers";
import ToastProvider from "@/components/providers/ToastProvider";
import { CartProvider } from "@/components/providers/CartProvider";

export const metadata = {
  title: {
    default: SITE_NAME,
    template: `%s | ${SITE_NAME}`,
  },
  description: SITE_DESCRIPTION,
  keywords: SITE_KEYWORDS,
  openGraph: {
    title: SITE_NAME,
    description: SITE_DESCRIPTION,
    url: SITE_URL,
    siteName: SITE_NAME,
    locale: "uk_UA",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: SITE_NAME,
    description: SITE_DESCRIPTION,
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default async function RootLayout({ children }) {
  const headersList = headers();
  const pathname = headersList.get("x-pathname") || "";
  const settings = readSiteSettings();
  const categories = readCategories();

  if (!settings.siteEnabled && !pathname.startsWith("/admin")) {
    return (
      <html lang="uk" suppressHydrationWarning>
        <head>
          <link rel="preconnect" href="https://fonts.googleapis.com" />
          <link rel="preconnect" href="https://fonts.gstatic.com" />
          <link
            href="https://fonts.googleapis.com/css2?family=Comfortaa:wght@300..700&family=Ubuntu:wght@400;500;700&display=swap"
            rel="stylesheet"
          />
          <meta name="apple-mobile-web-app-title" content="Pupsik" />
        </head>
        <body
          className="min-h-screen flex flex-col antialiased"
          suppressHydrationWarning
        >
          <main className="flex items-center justify-center h-[100dvh] w-screen">
            <MaintenancePage />
          </main>
        </body>
      </html>
    );
  }

  return (
    <html lang="uk" suppressHydrationWarning>
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" />
        <link
          href="https://fonts.googleapis.com/css2?family=Comfortaa:wght@300..700&family=Ubuntu:wght@400;500;700&display=swap"
          rel="stylesheet"
        />
        <meta name="apple-mobile-web-app-title" content="Pupsik" />
      </head>
      <body
        className="min-h-screen flex flex-col antialiased"
        suppressHydrationWarning
      >
        <ToastProvider>
          <CartProvider>
            {!pathname.startsWith("/admin") && (
              <Header phone={PHONE_NUMBER} categories={categories} />
            )}
            <main className="flex-grow container mx-auto px-4 py-6">
              {children}
            </main>
            {!pathname.startsWith("/admin") && <Footer phone={PHONE_NUMBER} />}
          </CartProvider>
        </ToastProvider>
      </body>
    </html>
  );
}