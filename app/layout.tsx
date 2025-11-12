import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Piteå Bygg & Entreprenad",
  description: "Byggföretag i Piteå som levererar hållbara projekt i tid och enligt budget.",
  openGraph: {
    title: "Piteå Bygg & Entreprenad",
    description: "Byggföretag i Piteå som levererar hållbara projekt i tid och enligt budget.",
    url: "https://www.example.com",
    siteName: "Piteå Bygg & Entreprenad",
    locale: "sv_SE",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Piteå Bygg & Entreprenad",
    description: "Hantverk med kvalitet i Norrbotten.",
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="sv">
      <body className="antialiased">{children}</body>
    </html>
  );
}
