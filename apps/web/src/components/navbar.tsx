"use client";

import Link from "next/link";
import { useBusiness } from "@/components/business-provider";

export function Navbar() {
  const { config } = useBusiness();

  if (!config) {
    return null;
  }

  return (
    <nav className="sticky top-0 z-50 w-full border-b border-black/5 bg-white/95 backdrop-blur">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          <div className="flex items-center gap-2">
            {config.logo_url ? (
              <img src={config.logo_url} alt={config.name} className="h-8 w-auto" />
            ) : (
              <div className="flex items-center gap-2">
                <div className="w-8 h-8 rounded-full" style={{ backgroundColor: config.primary_color }} />
                <span className={`font-bold text-lg text-black`}>{config.name}</span>
              </div>
            )}
          </div>
          <div className="hidden md:flex items-center gap-6">
            <Link href="/" className="text-sm font-medium text-gray-600 hover:text-black transition-colors">
              Home
            </Link>
            <Link href="/services" className="text-sm font-medium text-gray-600 hover:text-black transition-colors">
              Services
            </Link>
            <Link href="/booking" className="text-sm font-medium text-gray-600 hover:text-black transition-colors">
              Book Now
            </Link>
            <Link href="/about" className="text-sm font-medium text-gray-600 hover:text-black transition-colors">
              About
            </Link>
            <Link href="/contact" className="text-sm font-medium text-gray-600 hover:text-black transition-colors">
              Contact
            </Link>
          </div>
          <div className="flex items-center gap-3">
            <a
              href={`https://wa.me/${config.whatsapp_number.replace(/\+/g, "")}`}
              className="flex items-center gap-2 px-4 py-2 rounded-full bg-black text-white text-sm font-medium hover:bg-gray-800 transition-colors"
              target="_blank"
              rel="noopener noreferrer"
            >
              <span>WhatsApp</span>
            </a>
          </div>
        </div>
      </div>
    </nav>
  );
}
