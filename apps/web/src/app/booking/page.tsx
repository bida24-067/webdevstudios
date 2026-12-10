import { headers } from "next/headers";
import { BookingForm } from "@/components/booking-form";

export const dynamic = "force-dynamic";

export default async function BookingPage() {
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

  return (
    <div className="flex flex-col flex-1">
      <section className="py-16 px-4 sm:px-6 lg:px-8">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-12">
            <h1 className="text-3xl font-bold text-black mb-4">Book an Appointment</h1>
            <p className="text-gray-600">
              Select your service, date, and time. We&rsquo;ll open WhatsApp to confirm your booking.
            </p>
          </div>

          <div className="bg-white p-8 rounded-xl shadow-sm border border-gray-200">
            <BookingForm service={undefined} />
          </div>
        </div>
      </section>
    </div>
  );
}
