export default function Footer() {
  return (
    <footer className="bg-gray-950 border-t border-gray-800 py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-8">
          <div>
            <a href="#hero" className="flex items-center gap-2 text-xl font-bold text-white mb-4">
              <span className="text-2xl">🍓</span>
              <span style={{ fontFamily: "'Playfair Display', serif" }}>Babičkine marmelády</span>
            </a>
            <p className="text-gray-400 text-sm leading-relaxed">
              Domáce marmelády a džemy vyrobené s láskou podľa tradičných receptov babičky Aničky.
              Len prírodné ingrediencie, žiadne umelé prísady.
            </p>
          </div>

          <div>
            <h4 className="text-white font-semibold mb-4">Rýchle odkazy</h4>
            <ul className="space-y-2">
              {[
                { label: 'Naše marmelády', href: '#produkty' },
                { label: 'Darčekové balíčky', href: '#balicky' },
                { label: 'Časté otázky', href: '#faq' },
                { label: 'Kontakt', href: '#kontakt' },
              ].map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    className="text-gray-400 hover:text-amber-400 transition-all duration-300 text-sm"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="text-white font-semibold mb-4">Kontakt</h4>
            <ul className="space-y-2 text-gray-400 text-sm">
              <li>Záhradná 42, 949 01 Nitra</li>
              <li>+421 911 234 567</li>
              <li>obchod@babickinemarmelady.sk</li>
              <li>Po – Pi: 8:00 – 16:00</li>
            </ul>
          </div>
        </div>

        <div className="border-t border-gray-800 pt-8 text-center">
          <p className="text-gray-500 text-sm">
            © 2026 Babičkine marmelády. Všetky práva vyhradené.
          </p>
        </div>
      </div>
    </footer>
  );
}
