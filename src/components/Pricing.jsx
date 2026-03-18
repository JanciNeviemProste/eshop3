import useScrollAnimation from '../hooks/useScrollAnimation';

const PLANS = [
  {
    name: 'Ochutnávka',
    price: '14,90 €',
    description: 'Pre tých, čo chcú ochutnať',
    features: [
      '3 poháre marmelád podľa výberu',
      'Ručne písaný pozdrav',
      'Darčekové balenie',
      'Doručenie do 3 pracovných dní',
      'Recept od babičky Aničky',
    ],
    cta: 'Objednať ochutnávku',
    highlighted: false,
  },
  {
    name: 'Rodinný balíček',
    price: '34,90 €',
    description: 'Najobľúbenejší výber',
    features: [
      '6 pohárov marmelád podľa výberu',
      'Drevená darčeková krabica',
      'Doručenie zadarmo',
      'Ručne maľovaná etiketa',
      'Recept od babičky Aničky',
      'Sezónna limitovaná edícia',
      'Zľava 20 % oproti jednotlivým pohárom',
    ],
    cta: 'Objednať balíček',
    highlighted: true,
  },
  {
    name: 'Predplatné',
    price: '24,90 €/mes',
    description: 'Čerstvé marmelády každý mesiac',
    features: [
      '4 poháre mesačne (sezónny výber)',
      'Exkluzívne príchute len pre predplatiteľov',
      'Poštovné zadarmo',
      'Možnosť kedykoľvek zrušiť',
      'Vernostná zľava po 3. mesiaci',
      'Prístup k receptom a tipom',
    ],
    cta: 'Začať predplatné',
    highlighted: false,
  },
];

const CHECK = (
  <svg className="w-5 h-5 text-green-400 shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
    <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
  </svg>
);

export default function Pricing() {
  const [ref, isVisible] = useScrollAnimation(0.1);

  return (
    <section id="balicky" className="bg-gray-950 py-16 lg:py-24">
      <div
        ref={ref}
        className={`max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 transition-all duration-700 ease-out ${
          isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
        }`}
      >
        <div className="text-center mb-16">
          <h2
            className="text-3xl md:text-4xl font-bold text-white mb-4"
            style={{ fontFamily: "'Playfair Display', serif" }}
          >
            Darčekové balíčky
          </h2>
          <p className="text-gray-400 text-lg max-w-2xl mx-auto">
            Potešte svojich blízkych unikátnym darčekom. Naše balíčky sú ideálne na narodeniny,
            sviatky alebo jednoducho ako prejav pozornosti.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-5xl mx-auto items-start">
          {PLANS.map((plan) => (
            <div
              key={plan.name}
              className={`rounded-xl p-8 transition-all duration-300 hover:shadow-xl cursor-pointer ${
                plan.highlighted
                  ? 'bg-gray-800/80 border-2 border-amber-500 scale-105 ring-2 ring-amber-500/30 shadow-lg shadow-amber-500/10'
                  : 'bg-gray-800/50 border border-gray-700/50 hover:scale-[1.02] hover:border-amber-500/50'
              }`}
            >
              {plan.highlighted && (
                <div className="text-center mb-4">
                  <span className="bg-amber-600 text-white text-xs font-bold uppercase tracking-wider px-3 py-1 rounded-full">
                    Najobľúbenejší
                  </span>
                </div>
              )}

              <div className="text-center mb-6">
                <h3 className="text-xl font-bold text-white mb-1">{plan.name}</h3>
                <p className="text-gray-400 text-sm mb-4">{plan.description}</p>
                <div className="text-4xl font-bold text-white">{plan.price}</div>
              </div>

              <ul className="space-y-3 mb-8">
                {plan.features.map((feature) => (
                  <li key={feature} className="flex items-center gap-2 text-gray-300 text-sm">
                    {CHECK}
                    <span>{feature}</span>
                  </li>
                ))}
              </ul>

              <button
                className={`w-full py-3 rounded-lg font-semibold transition-all duration-300 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-amber-500 ${
                  plan.highlighted
                    ? 'bg-amber-600 hover:bg-amber-500 text-white shadow-md hover:shadow-lg focus:ring-offset-gray-800'
                    : 'bg-amber-600/20 hover:bg-amber-600 text-amber-400 hover:text-white border border-amber-600/50 hover:border-amber-600 focus:ring-offset-gray-800'
                }`}
              >
                {plan.cta}
              </button>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
