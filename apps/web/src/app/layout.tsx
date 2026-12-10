import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import { BusinessProvider } from "@/components/business-provider";
import { Navbar } from "@/components/navbar";
import { Footer } from "@/components/footer";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Booking Platform",
  description: "Book appointments with local salons and barbershops",
};

export default function RootLayout({
  children,
  businessConfig,
}: {
  children: React.ReactNode;
  businessConfig?: any;
}) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <head>
        {businessConfig && (
          <meta name="business-config" content={JSON.stringify(businessConfig)} />
        )}
      </head>
      <body className="min-h-full flex flex-col">
        <BusinessProvider>
          <Navbar />
          <main className="flex-1">{children}</main>
          <Footer />
        </BusinessProvider>
      </body>
    </html>
  );
}
