import { Button } from "./ui/button";

interface HeroProps {
  title: string;
  subtitle: string;
  imageUrl: string;
  primaryButtonText?: string;
  secondaryButtonText?: string;
  onPrimaryClick?: () => void;
  onSecondaryClick?: () => void;
}

export function Hero({
  title,
  subtitle,
  imageUrl,
  primaryButtonText = "Kom i gang",
  secondaryButtonText = "Læs mere",
  onPrimaryClick,
  onSecondaryClick,
}: HeroProps) {
  return (
    <section className="relative h-[480px] w-full max-w-[390px] mx-auto overflow-hidden">
      {/* Background Image */}
      <div
        className="absolute inset-0 bg-cover bg-center"
        style={{ backgroundImage: `url(${imageUrl})` }}
      />

      {/* Gradient Overlay */}
      <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/40 to-transparent" />

      {/* Content */}
      <div className="relative h-full flex flex-col items-center justify-end px-6 pb-12">
        <h1 className="text-white text-center mb-3">{title}</h1>
        <p className="text-white/90 text-center mb-8 max-w-[320px]">
          {subtitle}
        </p>

        {/* Buttons - Stacked Vertical */}
        <div className="w-full space-y-3">
          <Button
            onClick={onPrimaryClick}
            className="w-full bg-white text-[#0D1A33] hover:bg-gray-100"
          >
            {primaryButtonText}
          </Button>
          <Button
            onClick={onSecondaryClick}
            variant="outline"
            className="w-full border-white text-white hover:bg-white/10"
          >
            {secondaryButtonText}
          </Button>
        </div>
      </div>
    </section>
  );
}
