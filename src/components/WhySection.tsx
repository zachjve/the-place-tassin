export default function WhySection() {
  return (
    <section className="w-full bg-beige pt-20 md:pt-28 pb-24 md:pb-32">
      <div className="container mx-auto px-6 md:px-8">
        {/* Titre de section */}
        <h2 className="text-5xl md:text-6xl lg:text-7xl font-sloop-script text-black text-center mb-20 md:mb-28">
          Pourquoi Nous Choisir
        </h2>

        <div className="grid md:grid-cols-3 gap-8 md:gap-12 max-w-6xl mx-auto">
          {/* Carte 1 */}
          <div className="text-center">
            <div className="mb-6">
              <div className="w-20 h-20 mx-auto bg-green-base rounded-full flex items-center justify-center">
                <svg
                  className="w-10 h-10 text-yellow"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M12 4.354a4 4 0 110 5.292M15 21H3v-1a6 6 0 0112 0v1zm0 0h6v-1a6 6 0 00-9-5.197M13 7a4 4 0 11-8 0 4 4 0 018 0z"
                  />
                </svg>
              </div>
            </div>
            <h3 className="text-2xl md:text-3xl font-josefin-sans text-black uppercase tracking-wide mb-4">
              Équipe Certifiée
            </h3>
            <p className="text-base md:text-lg text-black font-montserrat-light leading-relaxed">
              Nos instructeurs sont certifiés et expérimentés pour vous accompagner dans votre parcours de bien-être.
            </p>
          </div>

          {/* Carte 2 */}
          <div className="text-center">
            <div className="mb-6">
              <div className="w-20 h-20 mx-auto bg-green-base rounded-full flex items-center justify-center">
                <svg
                  className="w-10 h-10 text-yellow"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z"
                  />
                </svg>
              </div>
            </div>
            <h3 className="text-2xl md:text-3xl font-josefin-sans text-black uppercase tracking-wide mb-4">
              Approche Personnalisée
            </h3>
            <p className="text-base md:text-lg text-black font-montserrat-light leading-relaxed">
              Chaque séance est adaptée à vos besoins spécifiques et à votre niveau pour des résultats optimaux.
            </p>
          </div>

          {/* Carte 3 */}
          <div className="text-center">
            <div className="mb-6">
              <div className="w-20 h-20 mx-auto bg-green-base rounded-full flex items-center justify-center">
                <svg
                  className="w-10 h-10 text-yellow"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6"
                  />
                </svg>
              </div>
            </div>
            <h3 className="text-2xl md:text-3xl font-josefin-sans text-black uppercase tracking-wide mb-4">
              Espace Serein
            </h3>
            <p className="text-base md:text-lg text-black font-montserrat-light leading-relaxed">
              Un environnement calme et apaisant pour vous permettre de vous reconnecter avec votre corps en toute sérénité.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}

