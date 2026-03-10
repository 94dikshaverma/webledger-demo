import { Navbar } from "@/components/Navbar";
import { Hero } from "@/components/Hero";
import { Features } from "@/components/Features";
import { Stats } from "@/components/Stats";
import { Integrations } from "@/components/Integrations";
import { Footer } from "@/components/Footer";

export default function Home() {
  return (
    <main className="min-h-screen bg-background selection:bg-primary/20 selection:text-primary">
      {/* Dynamic Nav */}
      <Navbar />

      {/* Hero Section */}
      <Hero />

      {/* Stats Quick Look */}
      <Stats />

      {/* Deep Features Grid */}
      <Features />

      {/* Integration Ecosystem */}
      <Integrations />

      {/* Full Footer Context */}
      <Footer />
    </main>
  );
}

