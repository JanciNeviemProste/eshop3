import useScrollAnimation from '../hooks/useScrollAnimation';

export default function Contact() {
  const [ref, isVisible] = useScrollAnimation(0.1);

  return (
    <section id="kontakt" className="bg-gray-950 py-16 lg:py-24">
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
            Kontaktujte nás
          </h2>
          <p className="text-gray-400 text-lg max-w-2xl mx-auto">
            Máte otázku, špeciálnu požiadavku alebo chcete veľkoobchodnú objednávku? Napíšte nám — ozveme sa Vám do 24 hodín.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 max-w-5xl mx-auto">
          <form
            onSubmit={(e) => e.preventDefault()}
            className="bg-gray-800/50 border border-gray-700/50 rounded-xl p-8 space-y-6"
          >
            <div>
              <label htmlFor="name" className="block text-sm font-medium text-gray-300 mb-2">
                Meno <span className="text-amber-400">*</span>
              </label>
              <input
                type="text"
                id="name"
                name="name"
                required
                className="w-full bg-gray-800 border border-gray-700 text-gray-100 px-4 py-3 rounded-lg focus:border-amber-500 focus:outline-none focus:ring-2 focus:ring-amber-500/30 transition-all duration-300 placeholder:text-gray-500"
                placeholder="Vaše meno a priezvisko"
              />
            </div>

            <div>
              <label htmlFor="email" className="block text-sm font-medium text-gray-300 mb-2">
                E-mail <span className="text-amber-400">*</span>
              </label>
              <input
                type="email"
                id="email"
                name="email"
                required
                className="w-full bg-gray-800 border border-gray-700 text-gray-100 px-4 py-3 rounded-lg focus:border-amber-500 focus:outline-none focus:ring-2 focus:ring-amber-500/30 transition-all duration-300 placeholder:text-gray-500"
                placeholder="vas@email.sk"
              />
            </div>

            <div>
              <label htmlFor="subject" className="block text-sm font-medium text-gray-300 mb-2">
                Predmet
              </label>
              <input
                type="text"
                id="subject"
                name="subject"
                className="w-full bg-gray-800 border border-gray-700 text-gray-100 px-4 py-3 rounded-lg focus:border-amber-500 focus:outline-none focus:ring-2 focus:ring-amber-500/30 transition-all duration-300 placeholder:text-gray-500"
                placeholder="O čo sa jedná?"
              />
            </div>

            <div>
              <label htmlFor="message" className="block text-sm font-medium text-gray-300 mb-2">
                Správa <span className="text-amber-400">*</span>
              </label>
              <textarea
                id="message"
                name="message"
                required
                rows={5}
                className="w-full bg-gray-800 border border-gray-700 text-gray-100 px-4 py-3 rounded-lg focus:border-amber-500 focus:outline-none focus:ring-2 focus:ring-amber-500/30 transition-all duration-300 resize-none placeholder:text-gray-500"
                placeholder="Napíšte nám Vašu správu..."
              />
            </div>

            <button
              type="submit"
              className="w-full bg-amber-600 hover:bg-amber-500 text-white py-3 rounded-lg font-semibold transition-all duration-300 shadow-md hover:shadow-lg focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-amber-500 focus:ring-offset-gray-800"
            >
              Odoslať správu
            </button>
          </form>

          <div className="space-y-8">
            <div className="bg-gray-800/50 border border-gray-700/50 rounded-xl p-8">
              <h3 className="text-xl font-semibold text-white mb-6">Kontaktné údaje</h3>

              <div className="space-y-5">
                <div className="flex items-start gap-4">
                  <span className="text-amber-400 text-xl mt-0.5">📍</span>
                  <div>
                    <p className="text-white font-medium">Adresa</p>
                    <p className="text-gray-400">Záhradná 42, 949 01 Nitra</p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <span className="text-amber-400 text-xl mt-0.5">📞</span>
                  <div>
                    <p className="text-white font-medium">Telefón</p>
                    <p className="text-gray-400">+421 911 234 567</p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <span className="text-amber-400 text-xl mt-0.5">✉️</span>
                  <div>
                    <p className="text-white font-medium">E-mail</p>
                    <p className="text-gray-400">obchod@babickinemarmelady.sk</p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <span className="text-amber-400 text-xl mt-0.5">🕐</span>
                  <div>
                    <p className="text-white font-medium">Pracovná doba</p>
                    <p className="text-gray-400">Po – Pi: 8:00 – 16:00</p>
                    <p className="text-gray-400">So: 9:00 – 12:00</p>
                    <p className="text-gray-400">Ne: zatvorené</p>
                  </div>
                </div>
              </div>
            </div>

            <div className="bg-gradient-to-br from-amber-900/30 to-orange-900/30 border border-amber-700/30 rounded-xl p-8">
              <h3 className="text-lg font-semibold text-amber-400 mb-2">🍯 Veľkoobchodné objednávky</h3>
              <p className="text-gray-300 text-sm leading-relaxed">
                Ste kaviareň, hotel alebo obchod so zdravou výživou? Ponúkame zvýhodnené ceny
                pre veľkoobchodných partnerov. Kontaktujte nás pre individuálnu cenovú ponuku.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
