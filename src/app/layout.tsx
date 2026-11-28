import type { Metadata } from "next";
import "./globals.css";
import { LanguageProvider } from "@/context/LanguageContext";

export const metadata: Metadata = {
  title: "NOIR COFFEE — Premium Specialty Coffee Shop | Baku",
  description: "Coffee is an art of everyday life. Bakıda premium specialty qəhvə təcrübəsi. Handcrafted single-origin coffee, artisan pastries and calm urban sanctuary.",
  keywords: ["NOIR COFFEE", "Specialty Coffee Baku", "Bakı Qəhvə", "Espresso Baku", "VDS Demo", "V60", "Artisan Bakery"],
  authors: [{ name: "Vision Digital Solutions" }],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="az">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,300;0,400;0,500;0,600;0,700;1,400&family=Inter:wght@300;400;500;600;700&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="bg-cream-100 text-espresso-900 selection:bg-espresso-900 selection:text-cream-100 antialiased min-h-screen flex flex-col font-sans">
        <LanguageProvider>
          {children}
        </LanguageProvider>
      </body>
    </html>
  );
}
