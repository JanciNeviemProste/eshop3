import useScrollAnimation from '../hooks/useScrollAnimation';
import useAnimatedCounter from '../hooks/useAnimatedCounter';
import images from '../data/images.json';

const STATS = [
  { target: 5000, suffix: '+', label: 'spokojných zákazníkov' },
  { target: 24, suffix: 'h', label: 'doručenie' },
  { target: 12, suffix: '', label: 'druhov marmelád' },
  { target: 49, suffix: '/10', label: 'hodnotenie' },
];

function StatItem({ target, suffix, label, isVisible }) {
  const count = useAnimatedCounter(target, isVisible);
  return (
    <div className="text-center">
      <div className="text-3xl font-bold text-amber-400">
        {count}{suffix}
      </div>
      <div className="text-sm text-gray-400 mt-1">{label}</div>
    </div>
  );
}

export default function Hero() {
  const [ref, isVisible] = useScrollAnimation(0.1);
  const [statsRef, statsVisible] = useScrollAnimation(0.3);

  return (
    <section id="hero" className="relative min-h-screen flex items-center justify-center overflow-hidden">
      <div className="absolute inset-0">
        <img
          src={images[0].large}
          alt={images[0].alt}
          className="object-cover w-full h-full"
          loading="eager"
          onError={(e) => {
            e.target.onerror = null;
            e.target.style.display = 'none';
            e.target.parentElement.classList.add('bg-gradient-to-br', 'from-amber-900', 'to-gray-950');
          }}
        />
        <div className="absolute inset-0 bg-gray-950/75 bg-gradient-to-b from-gray-950/80 via-gray-950/60 to-gray-950/90" />
      </div>

      <div
        ref={ref}
        className={`relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center py-24 transition-all duration-700 ease-out ${
          isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
        }`}
      >
        <div className="inline-block mb-6 px-4 py-2 rounded-full bg-amber-600/20 border border-amber-500/30 text-amber-400 text-sm font-medium">
          Akcia – ušetrite ešte dnes 🍯
        </div>

        <h1
          className="text-4xl md:text-5xl lg:text-6xl font-bold leading-tight mb-6 bg-gradient-to-r from-amber-300 to-orange-400 bg-clip-text text-transparent"
          style={{ fontFamily: "'Playfair Display', serif" }}
        >
          Domáce marmelády od babičky Aničky
        </h1>

        <p className="text-lg md:text-xl lg:text-2xl max-w-2xl mx-auto text-gray-300 mb-8 leading-relaxed">
          Tradičné recepty, čerstvé ovocie zo slovenskej záhrady a láska v každom pohári.
          Ochutnajte marmelády, aké robievala Vaša babička.
        </p>

        <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-16">
          <a
            href="#produkty"
            className="w-full sm:w-auto bg-amber-600 hover:bg-amber-500 text-white px-8 py-4 rounded-lg text-lg font-semibold transition-all duration-300 shadow-md hover:shadow-lg focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-amber-500 focus:ring-offset-gray-950"
          >
            Objednať teraz
          </a>
          <a
            href="#produkty"
            className="w-full sm:w-auto border border-gray-500 hover:border-amber-400 text-gray-300 hover:text-amber-400 px-8 py-4 rounded-lg text-lg font-medium transition-all duration-300 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-amber-500 focus:ring-offset-gray-950"
          >
            Zobraziť ponuku
          </a>
        </div>

        <div
          ref={statsRef}
          className="flex flex-wrap justify-center gap-8 md:gap-16"
        >
          {STATS.map((stat) => (
            <StatItem
              key={stat.label}
              target={stat.target}
              suffix={stat.suffix}
              label={stat.label}
              isVisible={statsVisible}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
