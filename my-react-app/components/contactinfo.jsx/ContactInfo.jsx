import { Phone, Mail, MapPin, Clock } from "lucide-react";

interface ContactInfoItem {
  icon: "phone" | "mail" | "location" | "clock";
  label: string;
  value: string;
}

const icons = {
  phone: Phone,
  mail: Mail,
  location: MapPin,
  clock: Clock,
};

interface ContactInfoProps {
  items: ContactInfoItem[];
}

export function ContactInfo({ items }: ContactInfoProps) {
  return (
    <div className="space-y-4">
      {items.map((item, index) => {
        const Icon = icons[item.icon];
        return (
          <div key={index} className="flex items-start gap-3">
            <div className="w-5 h-5 flex-shrink-0 mt-0.5">
              <Icon className="w-5 h-5 text-[#0D1A33]" />
            </div>
            <div>
              <p className="text-gray-900">{item.value}</p>
            </div>
          </div>
        );
      })}
    </div>
  );
}
