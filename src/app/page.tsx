import Hero from "@/components/Hero";
import Header from "@/components/Header";
import AboutSection from "@/components/AboutSection";

export default function Home() {
  return (
    <div className="min-h-screen bg-zinc-50 dark:bg-black">
      <Header />
      <Hero />
      <AboutSection />
    </div>
  );
}
