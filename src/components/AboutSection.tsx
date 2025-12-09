import Image from "next/image";

export default function AboutSection() {

  return (
    <section className="w-full bg-beige pt-20 md:pt-28 pb-24 md:pb-32">
      <div className="container mx-auto px-6 md:px-8">
        {/* Titre principal */}
        <div className="text-center mb-20 md:mb-28 max-w-6xl mx-auto">
          <h2 className="text-5xl md:text-6xl lg:text-7xl font-sloop-script text-black mb-4">
            Bienvenue
          </h2>
          <p className="text-lg md:text-xl text-black font-montserrat-light leading-relaxed">
            The Place est un espace dédié au bien-être et à la santé, où le Pilates 
            rencontre le drainage lymphatique pour vous offrir une expérience unique 
            de relaxation et de renforcement.
          </p>
        </div>

        {/* Section 1: Image à gauche, texte à droite */}
        <div className="grid md:grid-cols-2 gap-0 items-center">
          <div className="relative aspect-[3/4] overflow-hidden">
            <Image
              src="/images/about1.jpg"
              alt="Espace Pilates"
              fill
              className="object-cover"
            />
          </div>
          <div className="px-8 md:px-12">
            <h3 className="text-3xl md:text-4xl lg:text-5xl font-josefin-sans text-black uppercase tracking-wide mb-6">
              Pilates
            </h3>
            <p className="text-base md:text-lg text-black font-montserrat-light leading-relaxed mb-4">
              Renforcez votre corps en profondeur avec nos cours de Pilates adaptés 
              à tous les niveaux. Une méthode douce et efficace pour améliorer votre 
              posture, votre souplesse et votre force.
            </p>
            <p className="text-base md:text-lg text-black font-montserrat-light leading-relaxed">
              Nos séances sont personnalisées selon vos besoins et vos objectifs, 
              dans un environnement calme et bienveillant.
            </p>
          </div>
        </div>

        {/* Section 2: Image à droite, texte à gauche */}
        <div className="grid md:grid-cols-2 gap-0 items-center">
          <div className="md:order-2 relative aspect-[3/4] overflow-hidden">
            <Image
              src="/images/about2.jpg"
              alt="Pilates Reformer"
              fill
              className="object-cover"
            />
          </div>
          <div className="md:order-1 px-8 md:px-12">
            <h3 className="text-3xl md:text-4xl lg:text-5xl font-josefin-sans text-black uppercase tracking-wide mb-6">
              Pilates Reformer
            </h3>
            <p className="text-base md:text-lg text-black font-montserrat-light leading-relaxed mb-4">
              Découvrez le Pilates Reformer, une méthode de renforcement musculaire 
              utilisant une machine à ressorts. Idéal pour améliorer votre force, 
              votre flexibilité et votre posture.
            </p>
            <p className="text-base md:text-lg text-black font-montserrat-light leading-relaxed">
              Nos cours en petit groupe vous permettent un suivi personnalisé sur 
              cette machine emblématique du Pilates.
            </p>
          </div>
        </div>

        {/* Section 3: Image petite, texte grand */}
        <div className="grid md:grid-cols-2 gap-0 items-center">
          <div className="relative aspect-[3/4] overflow-hidden">
            <Image
              src="/images/about3.jpg"
              alt="Drainage"
              fill
              className="object-cover"
            />
          </div>
          <div className="px-8 md:px-12">
            <h3 className="text-3xl md:text-4xl lg:text-5xl font-josefin-sans text-black uppercase tracking-wide mb-6">
              Drainage
            </h3>
            <p className="text-base md:text-lg text-black font-montserrat-light leading-relaxed mb-4">
              Découvrez les bienfaits du drainage lymphatique manuel pour éliminer 
              les toxines, réduire la rétention d'eau et améliorer votre circulation. 
              Un moment de détente absolue.
            </p>
            <p className="text-base md:text-lg text-black font-montserrat-light leading-relaxed">
              Nos praticiens certifiés vous offrent un soin adapté à votre morphologie 
              pour un bien-être optimal.
            </p>
          </div>
        </div>

      </div>

      {/* Bandeau de motivation qui déborde */}
      <div className="w-screen py-8 md:py-12 mt-16 md:mt-20 relative left-1/2 right-1/2 -ml-[50vw] -mr-[50vw] overflow-hidden">
        <div className="flex animate-scroll whitespace-nowrap">
          <p className="text-5xl md:text-7xl lg:text-8xl font-josefin-sans text-black/7 uppercase tracking-wide leading-tight px-8 md:px-16 inline-block">
            Votre bien-être commence ici Reconnectez-vous avec votre corps Découvrez l'harmonie entre force et souplesse Un espace dédié à votre épanouissement personnel Transformez votre quotidien
          </p>
          <p className="text-5xl md:text-7xl lg:text-8xl font-josefin-sans text-black/7 uppercase tracking-wide leading-tight px-8 md:px-16 inline-block">
            Votre bien-être commence ici Reconnectez-vous avec votre corps Découvrez l'harmonie entre force et souplesse Un espace dédié à votre épanouissement personnel Transformez votre quotidien
          </p>
        </div>
      </div>
    </section>
  );
}
