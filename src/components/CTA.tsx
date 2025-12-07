import { Button } from "@/components/ui/button";
import { ArrowRight, Mail } from "lucide-react";

const CTA = () => {
  return (
    <section className="relative py-32 overflow-hidden">
      {/* Background effects */}
      <div className="absolute inset-0 bg-gradient-subtle" />
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-border to-transparent" />
      <div className="absolute inset-0 bg-gradient-radial from-primary/5 via-transparent to-transparent" />
      
      <div className="relative z-10 container mx-auto px-4">
        <div className="max-w-4xl mx-auto text-center">
          {/* Heading */}
          <h2 className="font-display text-4xl md:text-6xl font-bold mb-6">
            Redo att <span className="text-gradient">automatisera?</span>
          </h2>
          <p className="text-muted-foreground text-lg md:text-xl max-w-2xl mx-auto mb-10">
            Boka en kostnadsfri konsultation och låt oss visa hur AI kan 
            transformera ditt företag.
          </p>

          {/* CTA buttons */}
          <div className="flex flex-col sm:flex-row gap-4 justify-center mb-12">
            <Button variant="hero" size="xl">
              Boka gratis konsultation
              <ArrowRight className="w-5 h-5" />
            </Button>
            <Button variant="heroOutline" size="xl">
              <Mail className="w-5 h-5" />
              Kontakta oss
            </Button>
          </div>

          {/* Trust indicators */}
          <p className="text-sm text-muted-foreground">
            Ingen bindningstid • Resultatgaranti • Support ingår
          </p>
        </div>
      </div>
    </section>
  );
};

export default CTA;
