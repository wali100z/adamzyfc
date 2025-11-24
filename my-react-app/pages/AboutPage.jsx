import { Users, Target, Award, Heart } from "lucide-react";
import { FeatureCard } from "../components/FeatureCard";
import { ImageWithFallback } from "../components/figma/ImageWithFallback";

export function AboutPage() {
  const values = [
    {
      icon: Users,
      title: "Fællesskab",
      description: "Vi tror på at styrke fællesskabet gennem sport og sociale aktiviteter",
    },
    {
      icon: Target,
      title: "Ambition",
      description: "Vi stræber efter at udvikle både individer og hold til deres fulde potentiale",
    },
    {
      icon: Award,
      title: "Excellens",
      description: "Vi tilbyder professionel træning og faciliteter i verdensklasse",
    },
    {
      icon: Heart,
      title: "Passion",
      description: "Vi elsker det vi gør og deler vores passion med alle medlemmer",
    },
  ];

  return (
    <div className="w-full min-h-screen bg-white">
      {/* Header */}
      <div className="bg-gray-50 border-b border-gray-200 py-8">
        <div className="max-w-[390px] mx-auto px-6 text-center">
          <h1 className="text-[#0D1A33] mb-2">Om Klubben</h1>
          <p className="text-gray-600">Lær mere om vores historie og værdier</p>
        </div>
      </div>

      {/* Image + Text Section (2-Column → Stacked for mobile) */}
      <section className="py-12">
        <div className="max-w-[390px] mx-auto px-6">
          {/* Image */}
          <div className="w-full h-[240px] rounded-lg overflow-hidden mb-6">
            <ImageWithFallback
              src="https://images.unsplash.com/photo-1737229488068-4043dc2814d5?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxzcG9ydHMlMjBjbHViJTIwY29tbXVuaXR5fGVufDF8fHx8MTc2Mzk3NDE1NHww&ixlib=rb-4.1.0&q=80&w=1080"
              alt="Klubben community"
              className="w-full h-full object-cover"
            />
          </div>

          {/* Text */}
          <div>
            <h2 className="text-[#0D1A33] mb-4">Vores Historie</h2>
            <p className="text-gray-700 mb-4">
              Klubben blev grundlagt i 1975 med en vision om at skabe et fællesskab hvor alle,
              uanset alder og niveau, kunne dyrke deres passion for sport.
            </p>
            <p className="text-gray-700 mb-4">
              I dag er vi stolte af at have over 500 medlemmer og tilbyde en bred vifte af
              aktiviteter og træningsprogrammer. Vores faciliteter er konstant blevet opgraderet
              for at sikre den bedst mulige oplevelse for vores medlemmer.
            </p>
            <p className="text-gray-700">
              Vi er mere end bare en sportsklub - vi er et fællesskab der støtter hinanden,
              både på og udenfor banen.
            </p>
          </div>
        </div>
      </section>

      {/* Values Section */}
      <section className="py-12 bg-gray-50">
        <div className="max-w-[390px] mx-auto px-6">
          <h2 className="text-center text-[#0D1A33] mb-8">Vores Værdier</h2>
          <div className="space-y-6">
            {values.map((value, index) => (
              <FeatureCard
                key={index}
                icon={value.icon}
                title={value.title}
                description={value.description}
              />
            ))}
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-12 bg-[#0D1A33] text-white">
        <div className="max-w-[390px] mx-auto px-6">
          <div className="grid grid-cols-2 gap-8 text-center">
            <div>
              <div className="text-white mb-2">500+</div>
              <p className="text-white/80">Medlemmer</p>
            </div>
            <div>
              <div className="text-white mb-2">50</div>
              <p className="text-white/80">År</p>
            </div>
            <div>
              <div className="text-white mb-2">15</div>
              <p className="text-white/80">Trænere</p>
            </div>
            <div>
              <div className="text-white mb-2">8</div>
              <p className="text-white/80">Hold</p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
