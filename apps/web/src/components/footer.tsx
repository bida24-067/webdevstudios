"use client";

import Link from "next/link";
import { useBusiness } from "@/components/business-provider";

export function Footer() {
  const { config } = useBusiness();

  if (!config) {
    return null;
  }

  return (
    <footer className="border-t border-black/10 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-8">
          <div>
            <h3 className="font-bold text-lg mb-4">{config.name}</h3>
            <p className="text-sm text-gray-600">{config.description}</p>
          </div>
          <div>
            <h4 className="font-bold text-sm mb-4">Contact</h4>
            <p className="text-sm text-gray-600 mb-2">{config.address}</p>
            <p className="text-sm text-gray-600 mb-2">{config.city}</p>
            <p className="text-sm text-gray-600 mb-2">{config.whatsapp_number}</p>
            {config.email && <p className="text-sm text-gray-600">{config.email}</p>}
          </div>
          <div>
            <h4 className="font-bold text-sm mb-4">Quick Links</h4>
            <ul className="space-y-2 text-sm text-gray-600">
              <li><Link href="/" className="hover:text-black">Home</Link></li>
              <li><Link href="/services" className="hover:text-black">Services</Link></li>
              <li><Link href="/booking" className="hover:text-black">Book Now</Link></li>
              <li><Link href="/about" className="hover:text-black">About</Link></li>
            </ul>
          </div>
          <div>
            <h4 className="font-bold text-sm mb-4">Book via WhatsApp</h4>
            <p className="text-sm text-gray-600 mb-4">Message us to book an appointment</p>
            <a
              href={`https://wa.me/${config.whatsapp_number.replace(/\+/g, "")}`}
              className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-green-500 text-white text-sm font-medium hover:bg-green-600 transition-colors"
              target="_blank"
              rel="noopener noreferrer"
            >
              <span>Chat on WhatsApp</span>
            </a>
          </div>
        </div>
        <div className="border-t border-black/10 pt-8 text-center text-sm text-gray-500">
          {config.name} • {config.city} • Book online via WhatsApp
        </div>
      </div>
    </footer>
  );
}
