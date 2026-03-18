import { useState } from 'react';
import useScrollAnimation from '../hooks/useScrollAnimation';

const FAQ_ITEMS = [
  {
    question: 'Z akého ovocia vyrábate marmelády?',
    answer:
      'Používame výlučne čerstvé, sezónne ovocie z lokálnych slovenských záhrad a sadov. Jahody, čučoriedky, marhule, višne, hrušky a pomaranče vyberáme ručne v čase ich plnej zrelosti, aby sme zaručili najlepšiu chuť a kvalitu.',
  },
  {
    question: 'Obsahujú Vaše marmelády umelé prísady?',
    answer:
      'Nie, naše marmelády neobsahujú žiadne umelé farbivá, konzervačné látky ani arómy. Používame len ovocie, prírodný trstinový cukor a v niektorých receptoch kvapku citrónovej šťavy. Presne tak, ako ich robievala babička.',
  },
  {
    question: 'Ako dlho trvá doručenie objednávky?',
    answer:
      'Štandardné doručenie trvá 2 – 3 pracovné dni po celom Slovensku. Pri objednávkach nad 30 € je poštovné zadarmo. Balíčky starostlivo zabalíme, aby boli poháre počas prepravy v bezpečí. V prípade poškodenia Vám zásielku okamžite vymeníme.',
  },
  {
    question: 'Aká je trvanlivosť marmelád?',
    answer:
      'Neotvorená marmeláda vydrží minimálne 12 mesiacov od dátumu výroby. Po otvorení odporúčame spotrebovať do 4 týždňov a uchovávať v chladničke. Na každom pohári nájdete presný dátum výroby a odporúčanú spotrebu.',
  },
  {
    question: 'Môžem si objednať marmelády ako darček?',
    answer:
      'Samozrejme! Ponúkame špeciálne darčekové balenia v drevenej krabici s ručne maľovanou etiketou. K objednávke môžete pridať osobný pozdrav, ktorý napíšeme ručne na kartičku. Darčekové balíčky nájdete v sekcii „Balíčky".',
  },
  {
    question: 'Je možné predplatné kedykoľvek zrušiť?',
    answer:
      'Áno, naše mesačné predplatné môžete kedykoľvek zrušiť bez akýchkoľvek poplatkov či záväzkov. Stačí nás kontaktovať e-mailom alebo telefonicky najneskôr 5 dní pred plánovaným odoslaním ďalšej zásielky. Po 3. mesiaci automaticky získate vernostnú zľavu.',
  },
  {
    question: 'Vyrábate aj marmelády pre alergikov?',
    answer:
      'Naše marmelády sú prirodzene bezlepkové a neobsahujú mliečne produkty. Kompletný zoznam ingrediencií nájdete pri každom produkte. Ak máte špecifické diétne požiadavky, neváhajte nás kontaktovať — radi Vám poradíme s výberom.',
  },
];

function FaqItem({ question, answer }) {
  const [open, setOpen] = useState(false);

  return (
    <div className="border-b border-gray-800">
      <button
        onClick={() => setOpen(!open)}
        className="flex justify-between items-center w-full cursor-pointer py-5 text-left focus:outline-none focus:ring-2 focus:ring-amber-400 rounded"
        aria-expanded={open}
      >
        <span className="font-semibold text-white text-base pr-4">{question}</span>
        <svg
          className={`w-5 h-5 text-amber-400 shrink-0 transition-transform duration-300 ${
            open ? 'rotate-180' : ''
          }`}
          fill="none"
          viewBox="0 0 24 24"
          stroke="currentColor"
          strokeWidth={2}
        >
          <path strokeLinecap="round" strokeLinejoin="round" d="M19 9l-7 7-7-7" />
        </svg>
      </button>
      <div
        className={`overflow-hidden transition-all duration-300 ${
          open ? 'max-h-96 pb-5' : 'max-h-0'
        }`}
      >
        <p className="text-gray-400 leading-relaxed">{answer}</p>
      </div>
    </div>
  );
}

export default function Faq() {
  const [ref, isVisible] = useScrollAnimation(0.1);

  return (
    <section id="faq" className="bg-gray-900 py-16 lg:py-24">
      <div
        ref={ref}
        className={`max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 transition-all duration-700 ease-out ${
          isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
        }`}
      >
        <div className="text-center mb-16">
          <h2
            className="text-3xl md:text-4xl font-bold text-white mb-4"
            style={{ fontFamily: "'Playfair Display', serif" }}
          >
            Časté otázky
          </h2>
          <p className="text-gray-400 text-lg">
            Máte otázky? Nájdite odpovede na najčastejšie otázky našich zákazníkov.
          </p>
        </div>

        <div>
          {FAQ_ITEMS.map((item) => (
            <FaqItem key={item.question} question={item.question} answer={item.answer} />
          ))}
        </div>
      </div>
    </section>
  );
}
