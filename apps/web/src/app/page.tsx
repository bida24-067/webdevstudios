import { headers } from "next/headers";
import Link from "next/link";
import { ServiceCard } from "@/components/service-card";
import type { Service } from "@/types";

export const dynamic = "force-dynamic";

export default async function Home() {
  const headersList = await headers();
  const configHeader = headersList.get("x-business-config");

  let config: any = null;
  if (configHeader) {
    try {
      config = JSON.parse(configHeader);
    } catch {
      config = null;
    }
  }

  // Mock services for v1 - in production these come from D1
  const services: Service[] = [
    {
      id: "1",
      business_id: "1",
      name: "Classic Manicure",
      description: "Nail shaping, cuticle care, and polish",
      price: 120,
      duration_min: 45,
      category: "Nails",
      is_active: true,
      created_at: new Date().toISOString(),
    },
    {
      id: "2",
      business_id: "1",
      name: "Gel Manicure",
      description: "Long-lasting gel polish with UV cure",
      price: 180,
      duration_min: 60,
      category: "Nails",
      is_active: true,
      created_at: new Date().toISOString(),
    },
    {
      id: "3",
      business_id: "1",
      name: "Pedicure",
      description: "Foot soak, exfoliation, and polish",
      price: 200,
      duration_min: 60,
      category: "Nails",
      is_active: true,
      created_at: new Date().toISOString(),
    },
  ];

  return (
    <div className="flex flex-col flex-1">
      <section className="py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto text-center">
          <h1 className="text-4xl md:text-6xl font-bold text-black mb-6">
            Welcome to {config?.name || "Our Salon"}
          </h1>
          <p className="text-lg text-gray-600 mb-8 max-w-2xl mx-auto">
            {config?.description || "Professional beauty and grooming services. Book your appointment via WhatsApp."}
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              href="/services"
              className="px-8 py-4 rounded-md bg-black text-white font-medium hover:bg-gray-800 transition-colors"
            >
              View Services
            </Link>
            <a
              href={`https://wa.me/${config?.whatsapp_number?.replace(/\+/g, "") || ""}`}
              className="px-8 py-4 rounded-md bg-green-500 text-white font-medium hover:bg-green-600 transition-colors"
              target="_blank"
              rel="noopener noreferrer"
            >
              Book via WhatsApp
            </a>
          </div>
        </div>
      </section>

      <section className="py-20 px-4 sm:px-6 lg:px-8 bg-gray-50">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-2xl font-bold text-black mb-8 text-center">Our Services</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {services.map((service) => (
              <ServiceCard key={service.id} service={service} />
            ))}
          </div>
        </div>
      </section>

      <section className="py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="bg-black text-white p-12 rounded-xl text-center">
            <h2 className="text-3xl font-bold mb-4">Ready to book?</h2>
            <p className="text-gray-300 mb-6">
              Send us a WhatsApp message to check availability and book your slot.
            </p>
            <a
              href={`https://wa.me/${config?.whatsapp_number?.replace(/\+/g, "") || ""}`}
              className="inline-block px-8 py-3 rounded-md bg-white text-black font-medium hover:bg-gray-200 transition-colors"
              target="_blank"
              rel="noopener noreferrer"
            >
              Message on WhatsApp
            </a>
          </div>
        </div>
      </section>
    </div>
  );
}
