"use client";

import { useState } from "react";
import type { Service } from "@/types";
import { useBusiness } from "@/components/business-provider";

export function BookingForm({ service }: { service?: Service }) {
  const { config } = useBusiness();
  const [formData, setFormData] = useState({
    customer_name: "",
    customer_phone: "",
    booking_date: "",
    booking_time: "",
  });
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleChange = (key: string, value: string) => {
    setFormData((prev) => ({ ...prev, [key]: value }));
  };

  const generateWhatsAppMessage = () => {
    const serviceName = service?.name || "Service";
    const message = `Hi ${config?.name}, I'd like to book ${serviceName} on ${formData.booking_date} at ${formData.booking_time}. My name is ${formData.customer_name} and my phone is ${formData.customer_phone}.`;
    return encodeURIComponent(message);
  };

  const whatsappUrl = `https://wa.me/${config?.whatsapp_number.replace(/\+/g, "")}?text=${generateWhatsAppMessage()}`;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    // Open WhatsApp deep link
    window.open(whatsappUrl, "_blank");
    setIsSubmitting(false);
  };

  if (!config) return null;

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">
            Your Name
          </label>
          <input
            type="text"
            required
            className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-black focus:border-black outline-none"
            value={formData.customer_name}
            onChange={(e) => handleChange("customer_name", e.target.value)}
          />
        </div>
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">
            Phone Number
          </label>
          <input
            type="tel"
            required
            className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-black focus:border-black outline-none"
            value={formData.customer_phone}
            onChange={(e) => handleChange("customer_phone", e.target.value)}
          />
        </div>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">
            Date
          </label>
          <input
            type="date"
            required
            className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-black focus:border-black outline-none"
            value={formData.booking_date}
            onChange={(e) => handleChange("booking_date", e.target.value)}
          />
        </div>
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">
            Time
          </label>
          <input
            type="time"
            required
            className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-black focus:border-black outline-none"
            value={formData.booking_time}
            onChange={(e) => handleChange("booking_time", e.target.value)}
          />
        </div>
      </div>
      <button
        type="submit"
        disabled={isSubmitting}
        className="w-full px-4 py-3 rounded-md bg-black text-white font-medium hover:bg-gray-800 disabled:opacity-50 transition-colors"
      >
        {isSubmitting ? "Opening WhatsApp..." : "Book via WhatsApp"}
      </button>
    </form>
  );
}
