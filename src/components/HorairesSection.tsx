export default function HorairesSection() {
  return (
    <section className="w-full bg-white pt-20 md:pt-28 pb-24 md:pb-32">
      <div className="container mx-auto px-6 md:px-8">
        {/* Titre de section */}
        <h2 className="text-5xl md:text-6xl lg:text-7xl font-sloop-script text-black text-center mb-20 md:mb-28">
          Horaires & Tarifs
        </h2>

        <div className="grid md:grid-cols-2 gap-12 md:gap-16 max-w-5xl mx-auto">
          {/* Colonne Horaires */}
          <div>
            <h3 className="text-3xl md:text-4xl lg:text-5xl font-josefin-sans text-black uppercase tracking-wide mb-8">
              Nos Horaires
            </h3>
            <div className="space-y-6">
              <div className="border-b border-black/10 pb-4">
                <p className="text-lg md:text-xl font-josefin-sans text-black uppercase tracking-wide mb-2">
                  Lundi - Vendredi
                </p>
                <p className="text-base md:text-lg text-black font-montserrat-light">
                  9h00 - 20h00
                </p>
              </div>
              <div className="border-b border-black/10 pb-4">
                <p className="text-lg md:text-xl font-josefin-sans text-black uppercase tracking-wide mb-2">
                  Samedi
                </p>
                <p className="text-base md:text-lg text-black font-montserrat-light">
                  9h00 - 14h00
                </p>
              </div>
              <div className="pb-4">
                <p className="text-lg md:text-xl font-josefin-sans text-black uppercase tracking-wide mb-2">
                  Dimanche
                </p>
                <p className="text-base md:text-lg text-black font-montserrat-light">
                  Fermé
                </p>
              </div>
            </div>
          </div>

          {/* Colonne Tarifs */}
          <div>
            <h3 className="text-3xl md:text-4xl lg:text-5xl font-josefin-sans text-black uppercase tracking-wide mb-8">
              Nos Tarifs
            </h3>
            <div className="space-y-6">
              <div className="border-b border-black/10 pb-4">
                <p className="text-lg md:text-xl font-josefin-sans text-black uppercase tracking-wide mb-2">
                  Cours Collectif
                </p>
                <p className="text-base md:text-lg text-black font-montserrat-light">
                  À partir de 25€
                </p>
              </div>
              <div className="border-b border-black/10 pb-4">
                <p className="text-lg md:text-xl font-josefin-sans text-black uppercase tracking-wide mb-2">
                  Cours Particulier
                </p>
                <p className="text-base md:text-lg text-black font-montserrat-light">
                  À partir de 60€
                </p>
              </div>
              <div className="border-b border-black/10 pb-4">
                <p className="text-lg md:text-xl font-josefin-sans text-black uppercase tracking-wide mb-2">
                  Abonnement Mensuel
                </p>
                <p className="text-base md:text-lg text-black font-montserrat-light">
                  À partir de 120€
                </p>
              </div>
              <div className="pb-4">
                <p className="text-lg md:text-xl font-josefin-sans text-black uppercase tracking-wide mb-2">
                  Drainage Lymphatique
                </p>
                <p className="text-base md:text-lg text-black font-montserrat-light">
                  À partir de 70€
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

