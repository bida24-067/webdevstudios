import { headers } from "next/headers";

export const dynamic = "force-dynamic";

export default async function ContactPage() {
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
          <h1 className="text-3xl font-bold text-black mb-8">Contact {config?.name || "Us"}</h1>
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            <div className="space-y-6">
              <div>
                <h2 className="text-xl font-bold text-black mb-4">Get in Touch</h2>
                <p className="text-gray-600 mb-4">
                  Have questions or want to book? Reach out to us via WhatsApp or visit our studio.
                </p>
              </div>
              <div className="space-y-4">
                <div className="flex items-start gap-4">
                  <div className="w-10 h-10 rounded-full bg-green-100 flex items-center justify-center text-green-600">
                    <span>💬</span>
                  </div>
                  <div>
                    <h3 className="font-bold text-black">WhatsApp</h3>
                    <p className="text-gray-600">{config?.whatsapp_number}</p>
                  </div>
                </div>
                <div className="flex items-start gap-4">
                  <div className="w-10 h-10 rounded-full bg-blue-100 flex items-center justify-center text-blue-600">
                    <span>📍</span>
                  </div>
                  <div>
                    <h3 className="font-bold text-black">Address</h3>
                    <p className="text-gray-600">{config?.address}, {config?.city}</p>
                  </div>
                </div>
                {config?.email && (
                  <div className="flex items-start gap-4">
                    <div className="w-10 h-10 rounded-full bg-purple-100 flex items-center justify-center text-purple-600">
                      <span>✉️</span>
                    </div>
                    <div>
                      <h3 className="font-bold text-black">Email</h3>
                      <p className="text-gray-600">{config.email}</p>
                    </div>
                  </div>
                )}
              </div>
            </div>
            <div className="bg-black p-6 rounded-xl text-white">
              <h2 className="text-xl font-bold mb-4">Book via WhatsApp</h2>
              <p className="text-gray-300 mb-6">
                Click below to open WhatsApp and send us a message.
              </p>
              <a
                href={`https://wa.me/${config?.whatsapp_number?.replace(/\+/g, "") || ""}`}
                className="w-full px-6 py-3 rounded-md bg-white text-black font-medium hover:bg-gray-200 transition-colors text-center"
                target="_blank"
                rel="noopener noreferrer"
              >
                Message on WhatsApp
              </a>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
