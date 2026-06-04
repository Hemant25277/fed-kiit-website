import type { Metadata, Viewport } from "next";
import "./globals.css";
import { Toaster } from "sonner";

export const viewport: Viewport = {
  themeColor: "#050816",
};

export const metadata: Metadata = {
  title: "FED KIIT — Where Ideas Become Startups",
  description:
    "FED KIIT (Federation of Entrepreneurship Development) is KIIT's premier startup ecosystem. Empowering students to become founders through mentorship, innovation, and community.",
  keywords: [
    "FED KIIT",
    "Federation of Entrepreneurship Development",
    "KIIT startup",
    "entrepreneurship",
    "incubation",
    "student startup",
    "innovation",
  ],
  openGraph: {
    title: "FED KIIT — Where Ideas Become Startups",
    description:
      "Empowering the next generation of founders at KIIT University.",
    type: "website",
    locale: "en_IN",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className="scroll-smooth">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Space+Grotesk:wght@300;400;500;600;700&family=Inter:wght@300;400;500;600;700&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="bg-fed-bg-primary text-white antialiased selection:bg-fed-orange selection:text-white overflow-x-hidden min-h-screen">
        <Toaster theme="dark" position="bottom-right" richColors toastOptions={{ style: { background: 'rgba(10, 14, 28, 0.9)', backdropFilter: 'blur(10px)', border: '1px solid rgba(255,255,255,0.1)' } }} />
        {children}
      </body>
    </html>
  );
}
