import type { Metadata } from "next";
import { Inter, Mukta } from "next/font/google";
import "./globals.css";
import FrontendWrapper from "@/components/FrontendWrapper";
import { LanguageProvider } from "@/context/LanguageContext";

const inter = Inter({ subsets: ["latin"], variable: "--font-inter" });
const mukta = Mukta({
  weight: ["400", "500", "600", "700"],
  subsets: ["devanagari", "latin"],
  variable: "--font-mukta",
});

export const metadata: Metadata = {
  title: "VIGHNRAJ",
  description: "Official Website for the Vighnraj Ganpati Pandal in Surat, celebrating Ganpati 2024.",
  icons: {
    icon: '/logo.jpg',
    apple: '/logo.jpg',
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${inter.variable} ${mukta.variable}`}>
      <body className="bg-[#3b0918] bg-fixed text-[#fdfbf6] font-sans antialiased min-h-screen">
        {/* FrontendWrapper conditionally handles layout padding and BottomNav */}
        <LanguageProvider>
          <FrontendWrapper>
            {children}
          </FrontendWrapper>
        </LanguageProvider>
      </body>
    </html>
  );
}
