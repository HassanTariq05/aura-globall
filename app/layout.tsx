import type React from "react";
import type { Metadata } from "next";
import { Montserrat, Open_Sans } from "next/font/google";
import "./globals.css";

const montserrat = Montserrat({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-montserrat",
  weight: ["400", "600", "700", "900"],
});

const openSans = Open_Sans({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-open-sans",
  weight: ["400", "500", "600"],
});

export const metadata: Metadata = {
  title: "AGR Services - Empowering Your Career Journey",
  description:
    "Tailored job consultancy solutions for ambitious professionals. Connect with top employers and discover opportunities with guidance, transparency, and unwavering support.",
  generator: "v0.app",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${montserrat.variable} ${openSans.variable} antialiased`}
    >
      <body>
        {children}
        <a
          href="https://wa.me/923100009574?text=Hi,%20I%20am%20interested%20in%20job%20consultancy%20services"
          target="_blank"
          rel="noopener noreferrer"
          className="fixed bottom-6 right-6 bg-green-500 hover:bg-green-600 text-white w-16 h-16 rounded-full flex items-center justify-center shadow-lg transition duration-300 z-50"
        >
          {/* WhatsApp Icon (SVG) */}
          <svg
            xmlns="http://www.w3.org/2000/svg"
            viewBox="0 0 24 24"
            fill="currentColor"
            className="w-8 h-8"
          >
            <path d="M20.52 3.48A11.93 11.93 0 0012 0C5.37 0 0 5.37 0 12a11.97 11.97 0 001.73 6.14L0 24l5.97-1.56A11.96 11.96 0 0012 24c6.63 0 12-5.37 12-12 0-3.2-1.25-6.21-3.48-8.52zm-8.52 19.36a9.92 9.92 0 01-5.29-1.5l-.38-.23-3.55.93.95-3.47-.25-.36a9.95 9.95 0 01-1.53-5.26c0-5.52 4.48-10 10-10s10 4.48 10 10-4.48 10-10 10zm5.46-7.5c-.3-.15-1.77-.87-2.04-.97-.27-.1-.46-.15-.65.15s-.75.97-.92 1.17c-.17.2-.33.22-.61.07-.28-.15-1.17-.43-2.23-1.38-.82-.73-1.37-1.63-1.53-1.91-.16-.28-.02-.43.12-.58.12-.12.28-.3.42-.45.14-.15.18-.25.28-.42.1-.17.05-.32-.03-.45-.08-.13-.65-1.56-.89-2.14-.23-.56-.46-.48-.65-.49-.17 0-.37-.01-.57-.01-.2 0-.52.08-.8.38s-1.05 1.03-1.05 2.51 1.08 2.91 1.23 3.11c.15.2 2.12 3.24 5.13 4.55 3.01 1.3 3.01.87 3.56.82.56-.05 1.77-.72 2.02-1.42.25-.7.25-1.3.18-1.42-.07-.12-.27-.2-.57-.35z" />
          </svg>
        </a>
      </body>
    </html>
  );
}
