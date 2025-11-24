import { ContactInfo } from "../components/ContactInfo";
import { ContactMap } from "../components/ContactMap";
import { ContactForm } from "../components/ContactForm";

export function ContactPage() {
  const contactItems = [
    {
      icon: "phone" as const,
      label: "Telefon",
      value: "+45 12 34 56 78",
    },
    {
      icon: "mail" as const,
      label: "E-mail",
      value: "info@klubben.dk",
    },
    {
      icon: "location" as const,
      label: "Adresse",
      value: "Hovedgaden 123, 1234 København K",
    },
    {
      icon: "clock" as const,
      label: "Åbningstider",
      value: "Man-Fre: 06:00-22:00, Lør-Søn: 08:00-20:00",
    },
  ];

  return (
    <div className="w-full min-h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-white border-b border-gray-200 py-8">
        <div className="max-w-[390px] mx-auto px-6 text-center">
          <h1 className="text-[#0D1A33] mb-2">Kontakt Os</h1>
          <p className="text-gray-600">Vi er altid klar til at hjælpe dig</p>
        </div>
      </div>

      {/* Contact Info */}
      <section className="py-12 bg-white">
        <div className="max-w-[390px] mx-auto px-6">
          <h2 className="text-[#0D1A33] mb-6">Kontaktinformation</h2>
          <ContactInfo items={contactItems} />
        </div>
      </section>

      {/* Map */}
      <section className="py-12 bg-gray-50">
        <div className="max-w-[390px] mx-auto px-6">
          <h2 className="text-[#0D1A33] mb-6">Find Os Her</h2>
          <ContactMap />
        </div>
      </section>

      {/* Contact Form */}
      <section className="py-12 bg-white">
        <div className="max-w-[390px] mx-auto px-4">
          <h2 className="text-[#0D1A33] mb-6 text-center">Send Os En Besked</h2>
          <ContactForm />
        </div>
      </section>

      {/* Additional Info */}
      <section className="py-12 bg-[#0D1A33] text-white">
        <div className="max-w-[390px] mx-auto px-6 text-center">
          <h2 className="text-white mb-4">Besøg Os</h2>
          <p className="text-white/90 mb-6">
            Kom forbi til en uforpligtende snak og se vores faciliteter.
            Du er altid velkommen!
          </p>
          <p className="text-white/80">
            Book en guidet rundvisning ved at kontakte os på telefon eller e-mail.
          </p>
        </div>
      </section>
    </div>
  );
}
