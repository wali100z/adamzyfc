import { Link } from "react-router";
import { Facebook, Instagram, Twitter, Mail, Phone, MapPin } from "lucide-react";

export function Footer() {
  const navLinks = [
    { path: "/", label: "Forside" },
    { path: "/galleri", label: "Galleri" },
    { path: "/om-klubben", label: "Om Klubben" },
    { path: "/bliv-medlem", label: "Bliv Medlem" },
    { path: "/kontakt", label: "Kontakt Os" },
  ];

  return (
    <footer className="bg-[#0D1A33] text-white">
      <div className="max-w-[390px] mx-auto px-8 py-8">
        {/* Logo */}
        <div className="mb-6">
          <svg width="40" height="32" viewBox="0 0 40 32" fill="none" xmlns="http://www.w3.org/2000/svg">
            {/* Shield Background */}
            <path d="M20 2L4 7V14C4 22 10 28 20 30C30 28 36 22 36 14V7L20 2Z" fill="white"/>
            <path d="M20 2L4 7V14C4 22 10 28 20 30C30 28 36 22 36 14V7L20 2Z" stroke="#FFD700" strokeWidth="0.8"/>
            
            {/* Inner Shield Detail */}
            <path d="M20 4.5L6.5 8.5V14C6.5 20.5 11.5 25.5 20 27.5C28.5 25.5 33.5 20.5 33.5 14V8.5L20 4.5Z" fill="#1a2d4d"/>
            
            {/* Football */}
            <circle cx="20" cy="13" r="5" fill="#FFFFFF"/>
            <path d="M20 8L21.5 11.5L25 11.5L22.5 13.5L23.5 17L20 15L16.5 17L17.5 13.5L15 11.5L18.5 11.5L20 8Z" fill="#0D1A33"/>
            
            {/* Top Star */}
            <path d="M20 5L20.5 6.2L21.8 6.2L20.8 7L21.2 8.2L20 7.5L18.8 8.2L19.2 7L18.2 6.2L19.5 6.2L20 5Z" fill="#FFD700"/>
            
            {/* Bottom Banner */}
            <path d="M8 24L20 26L32 24V22L20 23.5L8 22V24Z" fill="#FFD700"/>
            
            {/* Letters on Banner */}
            <text x="20" y="24.5" fill="#0D1A33" textAnchor="middle" style={{ fontSize: '4px', fontWeight: 'bold' }}>
              VFC
            </text>
            
            {/* Laurel Wreaths */}
            <path d="M10 18C9 17 8 16 8 14.5" stroke="#FFD700" strokeWidth="0.5" fill="none"/>
            <path d="M11 19C10 18 9 17 9 15.5" stroke="#FFD700" strokeWidth="0.5" fill="none"/>
            <path d="M30 18C31 17 32 16 32 14.5" stroke="#FFD700" strokeWidth="0.5" fill="none"/>
            <path d="M29 19C30 18 31 17 31 15.5" stroke="#FFD700" strokeWidth="0.5" fill="none"/>
          </svg>
        </div>

        {/* Navigation Links */}
        <nav className="mb-6">
          <ul className="space-y-3">
            {navLinks.map((link) => (
              <li key={link.path}>
                <Link
                  to={link.path}
                  className="text-gray-300 hover:text-white transition-colors"
                >
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        {/* Contact Info */}
        <div className="mb-6 space-y-3 text-gray-300">
          <div className="flex items-center gap-3">
            <Phone className="w-4 h-4" />
            <span>+45 12 34 56 78</span>
          </div>
          <div className="flex items-center gap-3">
            <Mail className="w-4 h-4" />
            <span>info@klubben.dk</span>
          </div>
          <div className="flex items-center gap-3">
            <MapPin className="w-4 h-4" />
            <span>Hovedgaden 123, 1234 København</span>
          </div>
        </div>

        {/* Social Media Icons */}
        <div className="flex gap-4 mb-6">
          <a
            href="#"
            className="w-10 h-10 rounded-full bg-white/10 hover:bg-white/20 flex items-center justify-center transition-colors"
            aria-label="Facebook"
          >
            <Facebook className="w-5 h-5" />
          </a>
          <a
            href="#"
            className="w-10 h-10 rounded-full bg-white/10 hover:bg-white/20 flex items-center justify-center transition-colors"
            aria-label="Instagram"
          >
            <Instagram className="w-5 h-5" />
          </a>
          <a
            href="#"
            className="w-10 h-10 rounded-full bg-white/10 hover:bg-white/20 flex items-center justify-center transition-colors"
            aria-label="Twitter"
          >
            <Twitter className="w-5 h-5" />
          </a>
        </div>

        {/* Copyright */}
        <div className="pt-6 border-t border-white/10 text-center text-gray-400 text-sm">
          © 2025 Klubben. Alle rettigheder forbeholdes.
        </div>
      </div>
    </footer>
  );
}