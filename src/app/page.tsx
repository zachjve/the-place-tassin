import Hero from "@/components/Hero";
import Header from "@/components/Header";
import AboutSection from "@/components/AboutSection";
import HorairesSection from "@/components/HorairesSection";
import WhySection from "@/components/WhySection";
import CTA from "@/components/CTA";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <div className="min-h-screen bg-zinc-50 dark:bg-black">
      <Header />
      <Hero />
      <AboutSection />
      <HorairesSection />
      <WhySection />
      <CTA />
      <Footer />
    </div>
  );
}
