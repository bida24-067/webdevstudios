import { headers } from "next/headers";

export const dynamic = "force-dynamic";

export default async function AboutPage() {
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
        <div className="max-w-7xl mx-auto">
          <h1 className="text-3xl font-bold text-black mb-8">About {config?.name || "Us"}</h1>
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            <div>
              <p className="text-gray-600 leading-relaxed mb-6">
                {config?.description || "We are a professional beauty and grooming studio dedicated to serving our community with quality services."}
              </p>
              <div className="space-y-4">
                <div className="flex items-start gap-3">
                  <span className="text-black font-medium">Address</span>
                  <span className="text-gray-600">{config?.address}</span>
                </div>
                <div className="flex items-start gap-3">
                  <span className="text-black font-medium">City</span>
                  <span className="text-gray-600">{config?.city}</span>
                </div>
                <div className="flex items-start gap-3">
                  <span className="text-black font-medium">WhatsApp</span>
                  <span className="text-gray-600">{config?.whatsapp_number}</span>
                </div>
                {config?.email && (
                  <div className="flex items-start gap-3">
                    <span className="text-black font-medium">Email</span>
                    <span className="text-gray-600">{config.email}</span>
                  </div>
                )}
              </div>
            </div>
            <div className="bg-gray-50 p-6 rounded-lg">
              <h3 className="font-bold text-black mb-4">Hours of Operation</h3>
              <p className="text-sm text-gray-600">
                Please contact us via WhatsApp for current hours and availability.
              </p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
