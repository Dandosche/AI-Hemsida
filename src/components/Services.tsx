import { Bot, Workflow, BarChart3, MessageSquare, Zap, Shield } from "lucide-react";

const services = [
  {
    icon: Bot,
    title: "AI-chatbotar",
    description: "Intelligenta chatbotar som hanterar kundtjänst, bokar möten och svarar på frågor dygnet runt."
  },
  {
    icon: Workflow,
    title: "Arbetsflödesautomation",
    description: "Automatisera repetitiva uppgifter och koppla ihop dina verktyg för sömlösa arbetsflöden."
  },
  {
    icon: BarChart3,
    title: "Dataanalys & Insikter",
    description: "AI-driven analys som omvandlar din data till handlingsbara affärsinsikter."
  },
  {
    icon: MessageSquare,
    title: "E-postautomation",
    description: "Personaliserade e-postkampanjer och automatiska svar som engagerar dina kunder."
  },
  {
    icon: Zap,
    title: "Processoptimering",
    description: "Identifiera flaskhalsar och optimera processer för maximal effektivitet."
  },
  {
    icon: Shield,
    title: "Säker Integration",
    description: "Säkra API-integrationer som kopplar samman dina system på ett tryggt sätt."
  }
];

const Services = () => {
  return (
    <section className="relative py-32 overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0 bg-gradient-subtle" />
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-border to-transparent" />
      
      <div className="relative z-10 container mx-auto px-4">
        {/* Section header */}
        <div className="text-center mb-16">
          <h2 className="font-display text-4xl md:text-5xl font-bold mb-4">
            Våra <span className="text-gradient">tjänster</span>
          </h2>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
            Skräddarsydda AI-lösningar som passar just ditt företags behov och mål.
          </p>
        </div>

        {/* Services grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {services.map((service, index) => (
            <div 
              key={service.title}
              className="group relative p-8 rounded-2xl border-gradient bg-card/50 backdrop-blur-sm hover:bg-card/80 transition-all duration-500 hover:-translate-y-1"
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              {/* Icon */}
              <div className="w-14 h-14 rounded-xl bg-gradient-primary flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300">
                <service.icon className="w-7 h-7 text-primary-foreground" />
              </div>

              {/* Content */}
              <h3 className="font-display text-xl font-semibold mb-3 text-foreground">
                {service.title}
              </h3>
              <p className="text-muted-foreground leading-relaxed">
                {service.description}
              </p>

              {/* Hover glow effect */}
              <div className="absolute inset-0 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none">
                <div className="absolute -inset-px rounded-2xl bg-gradient-to-r from-primary/20 via-transparent to-glow-secondary/20 blur-xl" />
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Services;
