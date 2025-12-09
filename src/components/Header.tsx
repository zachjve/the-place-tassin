"use client";

import { useState, useEffect } from "react";
import Image from "next/image";

export default function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      const heroHeight = window.innerHeight * 0.9;
      setIsScrolled(window.scrollY > heroHeight);
    };

    window.addEventListener("scroll", handleScroll);
    handleScroll();

    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const toggleMenu = () => {
    setIsMenuOpen(!isMenuOpen);
  };

  const closeMenu = () => {
    setIsMenuOpen(false);
  };

  return (
    <>
      <header className="fixed top-0 left-0 right-0 z-50 w-full bg-transparent">
        <nav className="container mx-auto px-6 py-8 pb-2 flex items-center justify-between">
          <div className="relative h-10 w-auto">
            <Image
              src="/logo4.svg"
              alt="La Place Tassin"
              width={180}
              height={82}
              className={`h-full w-auto transition-all duration-300 ${
                isMenuOpen
                  ? "brightness-0"
                  : isScrolled
                    ? "brightness-0"
                    : "logo-yellow"
              }`}
              priority
            />
          </div>
          {/* Menu desktop */}
          <div className="hidden md:flex items-center gap-6">
            <a
              href="#"
              className={`text-sm font-light uppercase transition-colors font-montserrat-light ${
                isScrolled
                  ? "text-zinc-900 hover:text-zinc-700"
                  : "text-yellow hover:text-yellow/80"
              }`}
            >
              Accueil
            </a>
            <a
              href="#"
              className={`text-sm font-light uppercase transition-colors font-montserrat-light ${
                isScrolled
                  ? "text-zinc-900 hover:text-zinc-700"
                  : "text-yellow hover:text-yellow/80"
              }`}
            >
              À propos
            </a>
            <a
              href="#"
              className={`text-sm font-light uppercase transition-colors font-montserrat-light ${
                isScrolled
                  ? "text-zinc-900 hover:text-zinc-700"
                  : "text-yellow hover:text-yellow/80"
              }`}
            >
              Contact
            </a>
            <a
              href="#"
              className={`px-4 py-2 rounded-full text-sm font-medium uppercase transition-all font-montserrat-medium ${
                isScrolled
                  ? "bg-zinc-900 text-white hover:bg-zinc-700"
                  : "bg-beige text-black hover:opacity-90"
              }`}
            >
              Réserver
            </a>
          </div>
          {/* Bouton burger mobile */}
          <button
            className="md:hidden relative w-8 h-8 z-50 flex items-center justify-center"
            onClick={toggleMenu}
            aria-label="Toggle menu"
          >
            <span
              className={`absolute w-6 h-px transition-all duration-300 ${
                isMenuOpen
                  ? "rotate-45 bg-zinc-900"
                  : isScrolled
                    ? "-translate-y-1 bg-zinc-900"
                    : "-translate-y-1 bg-yellow"
              }`}
            />
            <span
              className={`absolute w-6 h-px transition-all duration-300 ${
                isMenuOpen
                  ? "-rotate-45 bg-zinc-900"
                  : isScrolled
                    ? "translate-y-1 bg-zinc-900"
                    : "translate-y-1 bg-yellow"
              }`}
            />
          </button>
        </nav>
      </header>

      {/* Menu mobile plein écran */}
      <div
        className={`fixed inset-0 z-40 bg-white transition-transform duration-300 ease-in-out ${
          isMenuOpen ? "translate-x-0" : "translate-x-full"
        }`}
      >
        <div className="flex flex-col items-center justify-center h-full gap-8">
          <a
            href="#"
            onClick={closeMenu}
            className="text-3xl font-light uppercase text-zinc-700 hover:text-zinc-900 transition-colors font-montserrat-light"
          >
            Accueil
          </a>
          <a
            href="#"
            onClick={closeMenu}
            className="text-3xl font-light uppercase text-zinc-700 hover:text-zinc-900 transition-colors font-montserrat-light"
          >
            À propos
          </a>
          <a
            href="#"
            onClick={closeMenu}
            className="text-3xl font-light uppercase text-zinc-700 hover:text-zinc-900 transition-colors font-montserrat-light"
          >
            Contact
          </a>
          <a
            href="#"
            onClick={closeMenu}
            className="px-8 py-4 rounded-full text-xl font-medium uppercase bg-beige text-black hover:opacity-90 transition-opacity font-montserrat-medium"
          >
            Réserver
          </a>
        </div>
      </div>
    </>
  );
}

