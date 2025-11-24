import { Button } from "./ui/button";
import { Check } from "lucide-react";

interface PricingCardProps {
  name: string;
  price: string;
  period: string;
  features: string[];
  highlighted?: boolean;
  onSelect?: () => void;
}

export function PricingCard({
  name,
  price,
  period,
  features,
  highlighted = false,
  onSelect,
}: PricingCardProps) {
  return (
    <div
      className={`w-full bg-white rounded-lg p-6 ${
        highlighted
          ? "border-2 border-[#0D1A33] shadow-lg"
          : "border border-gray-200"
      }`}
    >
      {/* Header */}
      <div className="text-center mb-6">
        <h3 className="text-[#0D1A33] mb-2">{name}</h3>
        <div className="mb-1">
          <span className="text-[#0D1A33]">{price}</span>
        </div>
        <p className="text-gray-500">{period}</p>
      </div>

      {/* Features */}
      <ul className="space-y-3 mb-6">
        {features.map((feature, index) => (
          <li key={index} className="flex items-start gap-3">
            <Check className="w-5 h-5 text-green-600 flex-shrink-0 mt-0.5" />
            <span className="text-gray-700">{feature}</span>
          </li>
        ))}
      </ul>

      {/* Button */}
      <Button
        onClick={onSelect}
        className={`w-full ${
          highlighted
            ? "bg-[#0D1A33] hover:bg-[#1a2d4d] text-white"
            : "bg-gray-100 hover:bg-gray-200 text-[#0D1A33]"
        }`}
      >
        Vælg plan
      </Button>
    </div>
  );
}
