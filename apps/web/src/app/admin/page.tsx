"use client";

import { useState, useEffect } from "react";
import Link from "next/link";

export default function AdminPage() {
  const [tab, setTab] = useState("services");
  const [services, setServices] = useState<any[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    // Fetch services for this business
    fetch("/api/services?business_id=1")
      .then((r) => r.json())
      .then((data) => {
        setServices(data || []);
        setIsLoading(false);
      })
      .catch(() => setIsLoading(false));
  }, []);

  return (
    <div className="flex flex-col h-full">
      <nav className="border-b border-gray-200 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            <Link href="/" className="flex items-center gap-2">
              <div className="w-8 h-8 rounded-lg bg-gray-900 flex items-center justify-center text-white text-lg">
                A
              </div>
              <span className="font-bold text-lg text-gray-900">Admin Panel</span>
            </Link>
            <div className="flex gap-4">
              <button
                onClick={() => setTab("services")}
                className={`px-4 py-2 text-sm font-medium rounded-md transition-colors ${
                  tab === "services"
                    ? "bg-gray-900 text-white"
                    : "text-gray-600 hover:bg-gray-100"
                }`}
              >
                Services
              </button>
              <button
                onClick={() => setTab("bookings")}
                className={`px-4 py-2 text-sm font-medium rounded-md transition-colors ${
                  tab === "bookings"
                    ? "bg-gray-900 text-white"
                    : "text-gray-600 hover:bg-gray-100"
                }`}
              >
                Bookings
              </button>
              <Link
                href="/"
                className="px-4 py-2 text-sm font-medium text-gray-600 hover:text-gray-900 transition-colors"
              >
                View Site
              </Link>
            </div>
          </div>
        </div>
      </nav>

      <div className="flex-1 overflow-y-auto bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          {tab === "services" ? (
            <ServicesTab services={services} isLoading={isLoading} />
          ) : (
            <BookingsTab />
          )}
        </div>
      </div>
    </div>
  );
}

function ServicesTab({ services, isLoading }: { services: any[]; isLoading: boolean }) {
  const [newService, setNewService] = useState({
    name: "",
    description: "",
    price: "",
    duration_min: "30",
    category: "",
  });

  const handleAddService = (e: React.FormEvent) => {
    e.preventDefault();
    // In production, POST to /api/services
    console.log("Add service:", newService);
  };

  if (isLoading) {
    return <div className="text-center py-20">Loading services...</div>;
  }

  return (
    <div className="space-y-8">
      <div className="flex justify-between items-center">
        <h2 className="text-2xl font-bold text-gray-900">Manage Services</h2>
        <button className="px-4 py-2 bg-gray-900 text-white rounded-md text-sm font-medium hover:bg-gray-800">
          + Add Service
        </button>
      </div>

      <div className="bg-white rounded-lg shadow border border-gray-200 p-6">
        <h3 className="font-bold text-gray-900 mb-6">Add New Service</h3>
        <form onSubmit={handleAddService} className="grid grid-cols-1 md:grid-cols-4 gap-4">
          <div className="md:col-span-2">
            <label className="block text-sm font-medium text-gray-700 mb-1">Service Name</label>
            <input
              type="text"
              required
              className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-black focus:border-black outline-none"
              value={newService.name}
              onChange={(e) => setNewService({ ...newService, name: e.target.value })}
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Price (BWP)</label>
            <input
              type="number"
              required
              className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-black focus:border-black outline-none"
              value={newService.price}
              onChange={(e) => setNewService({ ...newService, price: e.target.value })}
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Duration (min)</label>
            <input
              type="number"
              required
              className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-black focus:border-black outline-none"
              value={newService.duration_min}
              onChange={(e) => setNewService({ ...newService, duration_min: e.target.value })}
            />
          </div>
          <div className="md:col-span-2">
            <label className="block text-sm font-medium text-gray-700 mb-1">Category</label>
            <input
              type="text"
              className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-black focus:border-black outline-none"
              value={newService.category}
              onChange={(e) => setNewService({ ...newService, category: e.target.value })}
            />
          </div>
          <div className="md:col-span-2">
            <label className="block text-sm font-medium text-gray-700 mb-1">Description</label>
            <textarea
              className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-black focus:border-black outline-none"
              value={newService.description}
              onChange={(e) => setNewService({ ...newService, description: e.target.value })}
            />
          </div>
          <button
            type="submit"
            className="md:col-span-2 px-6 py-2 bg-black text-white rounded-md text-sm font-medium hover:bg-gray-800 transition-colors"
          >
            Create Service
          </button>
        </form>
      </div>

      <div className="bg-white rounded-lg shadow border border-gray-200">
        <table className="w-full text-left">
          <thead>
            <tr className="border-b border-gray-200">
              <th className="px-6 py-3 text-sm font-semibold text-gray-600">Name</th>
              <th className="px-6 py-3 text-sm font-semibold text-gray-600">Price</th>
              <th className="px-6 py-3 text-sm font-semibold text-gray-600">Duration</th>
              <th className="px-6 py-3 text-sm font-semibold text-gray-600">Category</th>
              <th className="px-6 py-3 text-sm font-semibold text-gray-600">Status</th>
              <th className="px-6 py-3 text-sm font-semibold text-gray-600">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-200">
            {services.length > 0 ? (
              services.map((s) => (
                <tr key={s.id} className="hover:bg-gray-50">
                  <td className="px-6 py-4 text-gray-900">{s.name}</td>
                  <td className="px-6 py-4 text-gray-600">{s.price} BWP</td>
                  <td className="px-6 py-4 text-gray-600">{s.duration_min} min</td>
                  <td className="px-6 py-4 text-gray-600">{s.category || "-"}</td>
                  <td className="px-6 py-4">
                    <span className="px-2 py-1 text-xs font-semibold rounded-full bg-green-100 text-green-700">
                      Active
                    </span>
                  </td>
                  <td className="px-6 py-4">
                    <button className="text-sm text-gray-600 hover:text-red-600">Delete</button>
                  </td>
                </tr>
              ))
            ) : (
              <tr>
                <td colSpan={6} className="px-6 py-8 text-center text-gray-500">
                  No services yet. Add your first service above.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}

function BookingsTab() {
  return (
    <div className="bg-white rounded-lg shadow border border-gray-200 p-6">
      <h2 className="text-2xl font-bold text-gray-900 mb-6">Bookings</h2>
      <div className="text-center py-20 text-gray-500">
        Bookings will appear here once clients book via WhatsApp.
      </div>
    </div>
  );
}
