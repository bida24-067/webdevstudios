import { headers } from "next/headers";
import { ServiceCard } from "@/components/service-card";
import type { Service } from "@/types";

export const dynamic = "force-dynamic";

export default async function ServicesPage() {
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
    {
      id: "4",
      business_id: "1",
      name: "Nail Art",
      description: "Custom designs and embellishments",
      price: 250,
      duration_min: 90,
      category: "Nails",
      is_active: true,
      created_at: new Date().toISOString(),
    },
    {
      id: "5",
      business_id: "1",
      name: "Haircut",
      description: "Precision cut and style",
      price: 150,
      duration_min: 45,
      category: "Hair",
      is_active: true,
      created_at: new Date().toISOString(),
    },
    {
      id: "6",
      business_id: "1",
      name: "Beard Trim",
      description: "Beard shaping and line-up",
      price: 80,
      duration_min: 30,
      category: "Barber",
      is_active: true,
      created_at: new Date().toISOString(),
    },
  ];

  const categories = [...new Set(services.map((s) => s.category))];

  return (
    <div className="flex flex-col flex-1">
      <section className="py-12 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <h1 className="text-3xl font-bold text-black mb-4">Services</h1>
          <p className="text-gray-600 mb-8">
            Browse our service menu and book your appointment via WhatsApp.
          </p>

          {categories.length > 0 && (
            <div className="flex gap-3 mb-8 overflow-x-auto pb-2">
              {categories.map((cat) => (
                <button
                  key={cat}
                  className="px-4 py-2 rounded-full border border-gray-300 text-sm font-medium text-gray-600 hover:border-black hover:text-black transition-colors whitespace-nowrap"
                >
                  {cat}
                </button>
              ))}
            </div>
          )}

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {services.map((service) => (
              <ServiceCard key={service.id} service={service} />
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
