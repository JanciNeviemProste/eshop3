import useScrollAnimation from '../hooks/useScrollAnimation';
import images from '../data/images.json';

const PRODUCTS = [
  {
    emoji: '🍓',
    title: 'Jahodová marmeláda',
    description:
      'Naša najobľúbenejšia klasika. Sladké jahody zo záhrady babičky Aničky, zberané ručne v čase plnej zrelosti. Bez umelých farbív a konzervantov — len ovocie, cukor a kvapka citrónovej šťavy. Ideálna na raňajkový chlieb aj do koláčov.',
    price: '4,90 €',
    image: 1,
  },
  {
    emoji: '🫐',
    title: 'Čučoriedková s vanilkou',
    description:
      'Jemná chuť lesných čučoriedok doplnená o nádych pravej vanilky. Táto marmeláda je obľúbená najmä medzi deťmi, no zaručene si ju zamilujú aj dospelí. Výborná k palacinkom, jogurtu alebo jednoducho na lyžičku.',
    price: '5,90 €',
    image: 2,
  },
  {
    emoji: '🍑',
    title: 'Marhuľový džem',
    description:
      'Slnkom vyzreté slovenské marhule z Podunajskej nížiny dodávajú tomuto džemu nezameniteľnú sladkosť. Hustá konzistencia a výrazná ovocná chuť robia z tohto džemu dokonalý základ pre buchty a veterníky.',
    price: '4,50 €',
    image: 3,
  },
  {
    emoji: '🍒',
    title: 'Višňová s čokoládou',
    description:
      'Neobvyklá kombinácia kyslých višní a horkej čokolády prekvapí aj najnáročnejších gurmánov. Táto limitovaná edícia sa rýchlo vypredáva — objednajte si ju, kým je ešte dostupná. Luxusný darček pre každú príležitosť.',
    price: '6,90 €',
    image: 4,
  },
  {
    emoji: '🍐',
    title: 'Hruškový s koricou',
    description:
      'Sezónna špeciálka, ktorá vonia po jeseni. Šťavnaté hrušky s jemným koricovým korením vytvárajú harmóniu chutí, ktorú si zamilujete. Skvelá k čerstvému pečivu, ale aj k syrovej doske na slávnostný stôl.',
    price: '5,50 €',
    image: 5,
  },
  {
    emoji: '🍊',
    title: 'Pomarančová s levanduľou',
    description:
      'Provensálska inšpirácia v slovenskom prevedení. Sladké pomaranče doplnené o sušenú levanduľu z nášho bylinného záhonu. Unikátna chuť, ktorú inde nenájdete. Obľúbená voľba zákazníkov hľadajúcich niečo výnimočné.',
    price: '6,50 €',
    image: 6,
  },
];

function handleImageError(e) {
  e.target.onerror = null;
  e.target.style.display = 'none';
  e.target.parentElement.classList.add('bg-gradient-to-br', 'from-amber-800', 'to-orange-900');
  e.target.parentElement.innerHTML =
    '<span class="text-4xl flex items-center justify-center w-full h-full">📷</span>';
}

export default function Features() {
  const [ref, isVisible] = useScrollAnimation(0.1);

  return (
    <section id="produkty" className="bg-gray-900 py-16 lg:py-24">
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
            Naše domáce marmelády
          </h2>
          <p className="text-gray-400 text-lg max-w-2xl mx-auto">
            Každý pohár je vyrobený s láskou podľa tradičných receptov. Vyberáme len najlepšie
            slovenské ovocie a nepoužívame žiadne umelé prísady.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {PRODUCTS.map((product) => (
            <div
              key={product.title}
              className="bg-gray-800/50 border border-gray-700/50 rounded-xl overflow-hidden hover:scale-[1.02] hover:shadow-xl hover:border-amber-500/50 transition-all duration-300 cursor-pointer group"
            >
              <div className="aspect-video overflow-hidden relative">
                <img
                  src={images[product.image].medium}
                  alt={product.title}
                  loading="lazy"
                  className="object-cover w-full h-full group-hover:scale-105 transition-transform duration-500"
                  onError={handleImageError}
                />
                <div className="absolute top-3 right-3 bg-amber-600 text-white px-3 py-1 rounded-full text-sm font-semibold shadow-lg">
                  {product.price}
                </div>
              </div>
              <div className="p-6">
                <div className="flex items-center gap-2 mb-3">
                  <span className="text-2xl">{product.emoji}</span>
                  <h3 className="text-xl font-semibold text-white">{product.title}</h3>
                </div>
                <p className="text-gray-400 text-base leading-relaxed mb-4">
                  {product.description}
                </p>
                <button className="w-full bg-amber-600/20 hover:bg-amber-600 text-amber-400 hover:text-white border border-amber-600/50 hover:border-amber-600 px-4 py-3 rounded-lg font-semibold transition-all duration-300 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-amber-500 focus:ring-offset-gray-800">
                  Pridať do košíka
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
