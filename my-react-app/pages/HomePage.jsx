import { useNavigate } from "react-router";
import { Hero } from "../components/Hero";
import { NewsCard } from "../components/NewsCard";
import { FeatureCard } from "../components/FeatureCard";
import { Users, Trophy, Calendar, Heart } from "lucide-react";
import { Button } from "../components/ui/button";

export function HomePage() {
  const navigate = useNavigate();

  const newsItems = [
    {
      id: "1",
      title: "Sejr i Weekendens Kamp",
      date: "20. november 2025",
      imageUrl: "https://images.unsplash.com/photo-1763318252210-7618a678c1f7?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxzcG9ydHMlMjB0ZWFtJTIwY2VsZWJyYXRpb258ZW58MXx8fHwxNzYzODk1MzgzfDA&ixlib=rb-4.1.0&q=80&w=1080",
      excerpt: "Vores hold vandt 3-1 i en spændende kamp mod topholdet. En fantastisk præstation af hele holdet!",
    },
    {
      id: "2",
      title: "Ny Træningsfaciliteter",
      date: "15. november 2025",
      imageUrl: "https://images.unsplash.com/photo-1522778119026-d647f0596c20?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxmb290YmFsbCUyMHN0YWRpdW18ZW58MXx8fHwxNzYzOTE3OTM2fDA&ixlib=rb-4.1.0&q=80&w=1080",
      excerpt: "Vi er glade for at kunne præsentere vores nyligt renoverede træningsfaciliteter for alle medlemmer.",
    },
    {
      id: "3",
      title: "Ungdomshold Klar til Sæson",
      date: "10. november 2025",
      imageUrl: "https://images.unsplash.com/photo-1603351820686-f6473ef07e4a?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx5b3V0aCUyMHNvY2NlciUyMHRlYW18ZW58MXx8fHwxNzYzOTc0OTc2fDA&ixlib=rb-4.1.0&q=80&w=1080",
      excerpt: "Vores ungdomshold har haft en fantastisk forberedelse og er nu klar til den kommende sæson.",
    },
  ];

  const features = [
    {
      icon: Users,
      title: "Fællesskab",
      description: "Bliv en del af et stærkt fællesskab med engagerede medlemmer",
    },
    {
      icon: Trophy,
      title: "Professionalisme",
      description: "Træn med erfarne trænere og moderne faciliteter",
    },
    {
      icon: Calendar,
      title: "Fleksibilitet",
      description: "Vælg mellem mange træningstider der passer til din hverdag",
    },
    {
      icon: Heart,
      title: "Passion",
      description: "Dyrk din sport med andre der deler din passion",
    },
  ];

  return (
    <div className="w-full">
      {/* Hero Section */}
      <Hero
        title="Velkommen til Klubben"
        subtitle="Mere end bare en sportsklub - et fællesskab for alle"
        imageUrl="https://images.unsplash.com/photo-1568495019994-e9f1045bf0ac?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxzb2NjZXIlMjBmb290YmFsbCUyMG1hdGNofGVufDF8fHx8MTc2Mzk3NDE1NHww&ixlib=rb-4.1.0&q=80&w=1080"
        primaryButtonText="Bliv Medlem"
        secondaryButtonText="Læs Om Os"
        onPrimaryClick={() => navigate("/bliv-medlem")}
        onSecondaryClick={() => navigate("/om-klubben")}
      />

      {/* Features Section - 3-Column → 1-column for mobile */}
      <section className="py-12 bg-gray-50">
        <div className="max-w-[390px] mx-auto px-6">
          <h2 className="text-center text-[#0D1A33] mb-8">Hvorfor Vælge Os?</h2>
          <div className="space-y-6">
            {features.map((feature, index) => (
              <FeatureCard
                key={index}
                icon={feature.icon}
                title={feature.title}
                description={feature.description}
              />
            ))}
          </div>
        </div>
      </section>

      {/* News Section */}
      <section className="py-12">
        <div className="max-w-[390px] mx-auto px-6">
          <h2 className="text-center text-[#0D1A33] mb-8">Seneste Nyheder</h2>
          <div className="space-y-6 flex flex-col items-center">
            {newsItems.map((news) => (
              <NewsCard
                key={news.id}
                title={news.title}
                date={news.date}
                imageUrl={news.imageUrl}
                excerpt={news.excerpt}
                onReadMore={() => console.log("Read more:", news.id)}
              />
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-12 bg-[#0D1A33] text-white">
        <div className="max-w-[390px] mx-auto px-6 text-center">
          <h2 className="text-white mb-4">Klar til at Komme i Gang?</h2>
          <p className="mb-8 text-white/90">
            Bliv en del af klubben i dag og oplev fællesskabet
          </p>
          <Button
            onClick={() => navigate("/bliv-medlem")}
            className="w-full bg-white text-[#0D1A33] hover:bg-gray-100"
          >
            Bliv Medlem Nu
          </Button>
        </div>
      </section>
    </div>
  );
}