import { PricingCard } from "../components/PricingCard";
import { ContactForm } from "../components/ContactForm";

export function MembershipPage() {
  const pricingPlans = [
    {
      name: "Basis",
      price: "299 kr",
      period: "pr. måned",
      features: [
        "Adgang til alle træninger",
        "Brug af faciliteter",
        "Online medlemsområde",
        "Nyhedsbrev og updates",
      ],
    },
    {
      name: "Standard",
      price: "499 kr",
      period: "pr. måned",
      features: [
        "Alt fra Basis",
        "Personlig træningsplan",
        "Deltag i turneringer",
        "Rabat på merchandise",
        "Gratis gæstetræning (1x/md)",
      ],
      highlighted: true,
    },
    {
      name: "Premium",
      price: "799 kr",
      period: "pr. måned",
      features: [
        "Alt fra Standard",
        "1-til-1 træning (2x/md)",
        "Ernæringsrådgivning",
        "Prioriteret booking",
        "Fri merchandise",
        "VIP events",
      ],
    },
  ];

  return (
    <div className="w-full min-h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-white border-b border-gray-200 py-8">
        <div className="max-w-[390px] mx-auto px-6 text-center">
          <h1 className="text-[#0D1A33] mb-2">Bliv Medlem</h1>
          <p className="text-gray-600">Vælg den medlemskabsplan der passer til dig</p>
        </div>
      </div>

      {/* Pricing Cards */}
      <section className="py-12">
        <div className="max-w-[390px] mx-auto px-6 space-y-6">
          {pricingPlans.map((plan, index) => (
            <PricingCard
              key={index}
              name={plan.name}
              price={plan.price}
              period={plan.period}
              features={plan.features}
              highlighted={plan.highlighted}
              onSelect={() => console.log("Selected plan:", plan.name)}
            />
          ))}
        </div>
      </section>

      {/* Contact Form Section */}
      <section className="py-12 bg-white">
        <div className="max-w-[390px] mx-auto px-4">
          <div className="text-center mb-8">
            <h2 className="text-[#0D1A33] mb-2">Har du spørgsmål?</h2>
            <p className="text-gray-600">
              Udfyld formularen og vi vender tilbage hurtigst muligt
            </p>
          </div>
          <ContactForm />
        </div>
      </section>

      {/* Benefits Section */}
      <section className="py-12 bg-[#0D1A33] text-white">
        <div className="max-w-[390px] mx-auto px-6">
          <h2 className="text-center text-white mb-8">Alle Medlemmer Får</h2>
          <ul className="space-y-4">
            <li className="flex items-start gap-3">
              <span className="text-xl">✓</span>
              <span>Gratis prøvetræning før tilmelding</span>
            </li>
            <li className="flex items-start gap-3">
              <span className="text-xl">✓</span>
              <span>Ingen bindingsperiode - opsig når du vil</span>
            </li>
            <li className="flex items-start gap-3">
              <span className="text-xl">✓</span>
              <span>Adgang til medlemsarrangementer</span>
            </li>
            <li className="flex items-start gap-3">
              <span className="text-xl">✓</span>
              <span>Professionelle og certificerede trænere</span>
            </li>
            <li className="flex items-start gap-3">
              <span className="text-xl">✓</span>
              <span>Moderne faciliteter og udstyr</span>
            </li>
          </ul>
        </div>
      </section>
    </div>
  );
}
