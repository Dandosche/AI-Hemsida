import { Sparkles } from "lucide-react";

const Footer = () => {
  return (
    <footer className="relative py-16 border-t border-border">
      <div className="container mx-auto px-4">
        <div className="flex flex-col md:flex-row items-center justify-between gap-6">
          {/* Logo */}
          <a href="/" className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-lg bg-gradient-primary flex items-center justify-center">
              <Sparkles className="w-4 h-4 text-primary-foreground" />
            </div>
            <span className="font-display font-bold text-lg text-foreground">AIFlow</span>
          </a>

          {/* Links */}
          <nav className="flex items-center gap-6 text-sm">
            <a href="#" className="text-muted-foreground hover:text-foreground transition-colors">
              Integritetspolicy
            </a>
            <a href="#" className="text-muted-foreground hover:text-foreground transition-colors">
              Villkor
            </a>
            <a href="#" className="text-muted-foreground hover:text-foreground transition-colors">
              Kontakt
            </a>
          </nav>

          {/* Copyright */}
          <p className="text-sm text-muted-foreground">
            © 2024 AIFlow. Alla rättigheter reserverade.
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
