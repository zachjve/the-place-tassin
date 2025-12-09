export default function Hero() {
  return (
    <section className="relative w-full h-90vh flex items-center justify-center overflow-hidden bg-gradient-green">
      <div className="relative z-10 text-center px-4">
        <h1 className="text-[80px] md:text-8xl lg:text-9xl font-sloop-script text-yellow leading-none">
          The Place
        </h1>
        <p className="mt-0 md:mt-1 lg:mt-2 text-sm md:text-2xl lg:text-3xl font-josefin-sans text-yellow uppercase tracking-wide">
          PILATES STUDIO & DRAINAGE LYMPHATIQUE
        </p>
      </div>
      <button className="absolute top-[72vh] left-1/2 transform -translate-x-1/2 -translate-y-1/2 z-10 px-8 py-3 md:px-10 md:py-4 bg-beige text-black font-montserrat-medium text-base md:text-lg rounded-full hover:opacity-90 transition-opacity">
        Réserver
      </button>
    </section>
  );
}

