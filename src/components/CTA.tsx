export default function CTA() {
  return (
    <section className="w-full bg-gradient-green py-20 md:py-28">
      <div className="container mx-auto px-6 md:px-8 text-center">
        <h2 className="text-5xl md:text-6xl lg:text-7xl font-sloop-script text-yellow mb-6 md:mb-8">
          Prêt à Commencer ?
        </h2>
        <p className="text-lg md:text-xl lg:text-2xl font-josefin-sans text-yellow uppercase tracking-wide mb-10 md:mb-12 max-w-2xl mx-auto">
          Rejoignez-nous pour une expérience de bien-être unique
        </p>
        <div className="flex flex-col sm:flex-row gap-4 sm:gap-6 justify-center items-center">
          <a
            href="#"
            className="px-8 py-4 md:px-10 md:py-4 bg-beige text-black font-montserrat-medium text-base md:text-lg rounded-full hover:opacity-90 transition-opacity uppercase"
          >
            Réserver une Séance
          </a>
          <a
            href="#"
            className="px-8 py-4 md:px-10 md:py-4 bg-transparent border-2 border-yellow text-yellow font-montserrat-medium text-base md:text-lg rounded-full hover:bg-yellow hover:text-green-base transition-all uppercase"
          >
            Nous Contacter
          </a>
        </div>
      </div>
    </section>
  );
}

