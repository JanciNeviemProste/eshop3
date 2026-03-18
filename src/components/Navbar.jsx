import { useState, useEffect } from 'react';

const NAV_LINKS = [
  { label: 'Domov', href: '#hero' },
  { label: 'Naše marmelády', href: '#produkty' },
  { label: 'Balíčky', href: '#balicky' },
  { label: 'Časté otázky', href: '#faq' },
  { label: 'Kontakt', href: '#kontakt' },
];

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <nav
      className={`fixed top-0 w-full z-50 transition-all duration-300 ${
        scrolled
          ? 'bg-gray-900/95 backdrop-blur-md shadow-lg'
          : 'bg-transparent'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 md:h-20">
          <a href="#hero" className="flex items-center gap-2 text-xl font-bold text-white transition-all duration-300 hover:text-amber-400">
            <span className="text-2xl">🍓</span>
            <span style={{ fontFamily: "'Playfair Display', serif" }}>Babičkine marmelády</span>
          </a>

          <div className="hidden md:flex items-center gap-8">
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="text-gray-300 hover:text-amber-400 transition-all duration-300 text-sm font-medium focus:outline-none focus:ring-2 focus:ring-amber-400 focus:ring-offset-2 focus:ring-offset-gray-900 rounded"
              >
                {link.label}
              </a>
            ))}
            <a
              href="#balicky"
              className="bg-amber-600 hover:bg-amber-500 text-white px-5 py-2 rounded-lg text-sm font-semibold transition-all duration-300 shadow-md hover:shadow-lg focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-amber-500"
            >
              Objednať teraz
            </a>
          </div>

          <button
            onClick={() => setMenuOpen(!menuOpen)}
            aria-label="Prepnúť menu"
            className="md:hidden text-gray-300 hover:text-white transition-all duration-300 focus:outline-none focus:ring-2 focus:ring-amber-400 rounded p-1"
          >
            <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
              {menuOpen ? (
                <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
              ) : (
                <path strokeLinecap="round" strokeLinejoin="round" d="M4 6h16M4 12h16M4 18h16" />
              )}
            </svg>
          </button>
        </div>
      </div>

      <div
        className={`md:hidden overflow-hidden transition-all duration-300 ${
          menuOpen ? 'max-h-screen' : 'max-h-0'
        }`}
      >
        <div className="bg-gray-900/95 backdrop-blur-md px-4 pb-4 space-y-2">
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              onClick={() => setMenuOpen(false)}
              className="block py-3 text-gray-300 hover:text-amber-400 transition-all duration-300 text-base font-medium border-b border-gray-800"
            >
              {link.label}
            </a>
          ))}
          <a
            href="#balicky"
            onClick={() => setMenuOpen(false)}
            className="block mt-2 text-center bg-amber-600 hover:bg-amber-500 text-white px-5 py-3 rounded-lg font-semibold transition-all duration-300"
          >
            Objednať teraz
          </a>
        </div>
      </div>
    </nav>
  );
}
