import { useState } from "react";
import { Link, useLocation } from "react-router";
import { Menu, X } from "lucide-react";
import { Button } from "./ui/button";

export function Navigation() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const location = useLocation();

  const navLinks = [
    { path: "/", label: "Forside" },
    { path: "/galleri", label: "Galleri" },
    { path: "/om-klubben", label: "Om Klubben" },
    { path: "/bliv-medlem", label: "Bliv Medlem" },
    { path: "/kontakt", label: "Kontakt Os" },
  ];

  return (
    <>
      {/* Mobile Navigation Bar */}
      <header className="fixed top-0 left-0 right-0 z-50 bg-white shadow-[0_2px_12px_rgba(0,0,0,0.06)]">
        <div className="h-[72px] px-4 flex items-center justify-between max-w-[390px] mx-auto">
          {/* Logo */}
          <Link to="/" className="flex items-center">
            <div className="h-8 flex items-center">
              <svg width="40" height="32" viewBox="0 0 40 32" fill="none" xmlns="http://www.w3.org/2000/svg">
                {/* Shield Background */}
                <path d="M20 2L4 7V14C4 22 10 28 20 30C30 28 36 22 36 14V7L20 2Z" fill="#0D1A33"/>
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
          </Link>

          {/* Hamburger Menu Button */}
          <button
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            className="w-6 h-6 flex items-center justify-center"
            aria-label="Toggle menu"
          >
            <Menu className="w-6 h-6 text-[#0D1A33]" />
          </button>
        </div>
      </header>

      {/* Mobile Menu Drawer */}
      <div
        className={`fixed inset-0 z-50 transition-opacity duration-300 ${
          isMenuOpen ? "opacity-100 pointer-events-auto" : "opacity-0 pointer-events-none"
        }`}
      >
        {/* Overlay */}
        <div
          className="absolute inset-0 bg-black/40"
          onClick={() => setIsMenuOpen(false)}
        />

        {/* Drawer */}
        <div
          className={`absolute top-0 right-0 h-full w-[280px] bg-white shadow-xl transition-transform duration-300 ${
            isMenuOpen ? "translate-x-0" : "translate-x-full"
          }`}
        >
          <div className="h-full flex flex-col">
            {/* Close Button */}
            <div className="h-[72px] px-4 flex items-center justify-end border-b border-gray-100">
              <button
                onClick={() => setIsMenuOpen(false)}
                className="w-6 h-6 flex items-center justify-center"
                aria-label="Close menu"
              >
                <X className="w-6 h-6 text-[#0D1A33]" />
              </button>
            </div>

            {/* Navigation Links */}
            <nav className="flex-1 px-6 py-8">
              <ul className="space-y-5">
                {navLinks.map((link) => (
                  <li key={link.path}>
                    <Link
                      to={link.path}
                      onClick={() => setIsMenuOpen(false)}
                      className={`block py-2 transition-colors ${
                        location.pathname === link.path
                          ? "text-[#0D1A33]"
                          : "text-gray-600 hover:text-[#0D1A33]"
                      }`}
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>

            {/* CTA Button */}
            <div className="p-6 border-t border-gray-100">
              <Link to="/bliv-medlem" onClick={() => setIsMenuOpen(false)}>
                <Button className="w-full bg-[#0D1A33] hover:bg-[#1a2d4d] text-white">
                  Bliv Medlem Nu
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </div>

      {/* Spacer to prevent content from going under fixed header */}
      <div className="h-[72px]" />
    </>
  );
}