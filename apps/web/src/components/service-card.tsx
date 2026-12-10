import Link from "next/link";
import type { Service } from "@/types";

export function ServiceCard({ service }: { service: Service }) {
  return (
    <div className="border border-gray-200 rounded-lg p-6 hover:shadow-md transition-shadow">
      <div className="flex justify-between items-start mb-2">
        <h3 className="font-semibold text-lg">{service.name}</h3>
        <span className="font-bold">{service.price} BWP</span>
      </div>
      {service.description && (
        <p className="text-sm text-gray-600 mb-4">{service.description}</p>
      )}
      <div className="flex items-center gap-2 text-sm text-gray-500 mb-4">
        <span>{service.duration_min} min</span>
        {service.category && <span>• {service.category}</span>}
      </div>
      <Link
        href={`/booking?service=${service.id}`}
        className="inline-flex items-center justify-center w-full px-4 py-2 rounded-md bg-black text-white text-sm font-sm hover:bg-gray-800 transition-colors"
      >
        Book Now
      </Link>
    </div>
  );
}
