import { CheckCircle, Clock, TrendingUp, Users } from "lucide-react";

const benefits = [
  {
    icon: Clock,
    title: "Spara 20+ timmar per vecka",
    description: "Automatisera manuella uppgifter och fokusera på det som verkligen driver ditt företag framåt."
  },
  {
    icon: TrendingUp,
    title: "Öka din produktivitet",
    description: "Låt AI hantera rutinarbete medan du och ditt team fokuserar på strategiska beslut."
  },
  {
    icon: Users,
    title: "Bättre kundupplevelse",
    description: "Snabbare svarstider och personaliserad kommunikation som kunderna uppskattar."
  }
];

const Benefits = () => {
  return (
    <section className="relative py-32 overflow-hidden">
      {/* Background effects */}
      <div className="absolute inset-0 bg-card/30" />
      <div className="absolute top-1/2 left-0 w-72 h-72 bg-glow-primary/5 rounded-full blur-3xl" />
      <div className="absolute bottom-0 right-0 w-96 h-96 bg-glow-secondary/5 rounded-full blur-3xl" />
      
      <div className="relative z-10 container mx-auto px-4">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Left content */}
          <div>
            <h2 className="font-display text-4xl md:text-5xl font-bold mb-6">
              Varför välja <span className="text-gradient">AI-automatisering?</span>
            </h2>
            <p className="text-muted-foreground text-lg mb-10 leading-relaxed">
              I en värld där konkurrensen ökar behöver företag arbeta smartare, inte hårdare. 
              Våra AI-lösningar ger dig verktygen att ligga steget före.
            </p>

            {/* Benefits list */}
            <div className="space-y-6">
              {benefits.map((benefit, index) => (
                <div 
                  key={benefit.title}
                  className="flex gap-4 p-6 rounded-xl border-gradient bg-card/50 backdrop-blur-sm hover:bg-card/80 transition-all duration-300"
                >
                  <div className="flex-shrink-0 w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center">
                    <benefit.icon className="w-6 h-6 text-primary" />
                  </div>
                  <div>
                    <h3 className="font-display font-semibold text-lg mb-1">{benefit.title}</h3>
                    <p className="text-muted-foreground">{benefit.description}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Right content - Feature highlights */}
          <div className="relative">
            <div className="absolute inset-0 bg-gradient-radial from-primary/10 via-transparent to-transparent" />
            
            <div className="relative p-8 rounded-3xl border-gradient bg-card/50 backdrop-blur-sm">
              <div className="space-y-6">
                <div className="flex items-center gap-3">
                  <CheckCircle className="w-6 h-6 text-primary" />
                  <span className="text-foreground font-medium">Ingen teknisk kunskap krävs</span>
                </div>
                <div className="flex items-center gap-3">
                  <CheckCircle className="w-6 h-6 text-primary" />
                  <span className="text-foreground font-medium">Snabb implementation</span>
                </div>
                <div className="flex items-center gap-3">
                  <CheckCircle className="w-6 h-6 text-primary" />
                  <span className="text-foreground font-medium">Skalbar lösning</span>
                </div>
                <div className="flex items-center gap-3">
                  <CheckCircle className="w-6 h-6 text-primary" />
                  <span className="text-foreground font-medium">Kontinuerlig support</span>
                </div>
                <div className="flex items-center gap-3">
                  <CheckCircle className="w-6 h-6 text-primary" />
                  <span className="text-foreground font-medium">ROI inom veckor</span>
                </div>
              </div>

              {/* Decorative elements */}
              <div className="absolute -top-4 -right-4 w-24 h-24 bg-gradient-primary rounded-2xl opacity-20 blur-xl" />
              <div className="absolute -bottom-4 -left-4 w-20 h-20 bg-glow-secondary rounded-full opacity-20 blur-xl" />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Benefits;
