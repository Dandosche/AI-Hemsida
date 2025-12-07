import { Button } from "@/components/ui/button";
import { Sparkles, Menu } from "lucide-react";
import { useState } from "react";

const Header = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  return (
    <header className="fixed top-0 left-0 right-0 z-50">
      <div className="absolute inset-0 bg-background/80 backdrop-blur-xl border-b border-border/50" />
      
      <div className="relative container mx-auto px-4">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <a href="/" className="flex items-center gap-2 group">
            <div className="w-9 h-9 rounded-lg bg-gradient-primary flex items-center justify-center group-hover:scale-105 transition-transform">
              <Sparkles className="w-5 h-5 text-primary-foreground" />
            </div>
            <span className="font-display font-bold text-xl text-foreground">AIFlow</span>
          </a>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center gap-8">
            <a href="#tjanster" className="text-muted-foreground hover:text-foreground transition-colors">
              Tjänster
            </a>
            <a href="#fordelar" className="text-muted-foreground hover:text-foreground transition-colors">
              Fördelar
            </a>
            <a href="#kontakt" className="text-muted-foreground hover:text-foreground transition-colors">
              Kontakt
            </a>
          </nav>

          {/* CTA Button */}
          <div className="hidden md:block">
            <Button variant="hero" size="default">
              Kom igång
            </Button>
          </div>

          {/* Mobile menu button */}
          <button 
            className="md:hidden p-2 text-muted-foreground hover:text-foreground"
            onClick={() => setIsMenuOpen(!isMenuOpen)}
          >
            <Menu className="w-6 h-6" />
          </button>
        </div>

        {/* Mobile menu */}
        {isMenuOpen && (
          <div className="md:hidden absolute top-full left-0 right-0 bg-background/95 backdrop-blur-xl border-b border-border p-4 space-y-4">
            <a href="#tjanster" className="block text-muted-foreground hover:text-foreground transition-colors py-2">
              Tjänster
            </a>
            <a href="#fordelar" className="block text-muted-foreground hover:text-foreground transition-colors py-2">
              Fördelar
            </a>
            <a href="#kontakt" className="block text-muted-foreground hover:text-foreground transition-colors py-2">
              Kontakt
            </a>
            <Button variant="hero" size="default" className="w-full">
              Kom igång
            </Button>
          </div>
        )}
      </div>
    </header>
  );
};

export default Header;
