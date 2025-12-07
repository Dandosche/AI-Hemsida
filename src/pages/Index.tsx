import Header from "@/components/Header";
import Hero from "@/components/Hero";
import Services from "@/components/Services";
import Benefits from "@/components/Benefits";
import CTA from "@/components/CTA";
import Footer from "@/components/Footer";

const Index = () => {
  return (
    <div className="min-h-screen bg-background">
      <Header />
      <main>
        <Hero />
        <section id="tjanster">
          <Services />
        </section>
        <section id="fordelar">
          <Benefits />
        </section>
        <section id="kontakt">
          <CTA />
        </section>
      </main>
      <Footer />
    </div>
  );
};

export default Index;
