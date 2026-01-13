import nspcLogo from "@assets/NSPC LOGO - Transparent.png";
import { ChevronRight } from "lucide-react";

export default function HeroSection() {
  return (
    <section className="pt-24 pb-0 px-4 bg-gradient-to-br from-background via-muted/20 to-background relative overflow-hidden" data-testid="section-hero" aria-label="Hero section with club information">
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-primary/5 via-transparent to-transparent pointer-events-none" />
      
      <div className="max-w-6xl mx-auto">
        <div className="flex flex-col lg:flex-row items-center gap-8 lg:gap-12">
          <div className="flex-1 text-center lg:text-left animate-fade-in">
            <a 
              href="https://northshorepickleball.club"
              className="inline-block cursor-pointer"
              aria-label="Visit North Shore Pickleball Club website"
            >
              <picture>
                <source srcSet="/assets/NSPC%20LOGO%20-%20Transparent.webp" type="image/webp" />
                <img 
                  src={nspcLogo} 
                  alt="North Shore Pickleball Club Logo" 
                  className="w-48 md:w-56 lg:w-64 mx-auto lg:mx-0 mb-6 animate-slide-up hover:scale-105 transition-transform"
                  data-testid="img-nspc-logo"
                  width="256"
                  height="256"
                  fetchPriority="high"
                  loading="eager"
                  decoding="async"
                />
              </picture>
            </a>
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-heading font-bold text-foreground mb-4 animate-slide-up" 
                style={{ animationDelay: '0.2s' }}
                data-testid="text-club-name">
              North Shore<br />
              <span className="text-primary">Pickleball Club</span>
            </h1>
            <p className="text-lg md:text-xl text-muted-foreground font-medium mb-8 animate-slide-up" 
               style={{ animationDelay: '0.4s' }}
               data-testid="text-affiliation">
              Proudly Affiliated with the World Pickleball Association
            </p>
          </div>
          
          <div className="flex-1 grid grid-cols-2 gap-4 max-w-md animate-fade-in" style={{ animationDelay: '0.8s' }}>
            <div className="bg-card p-4 rounded-xl text-center hover-elevate">
              <div className="text-3xl font-heading font-bold text-primary">12</div>
              <div className="text-sm text-muted-foreground">Courts Available</div>
            </div>
            <div className="bg-card p-4 rounded-xl text-center hover-elevate">
              <div className="text-3xl font-heading font-bold text-primary">$20</div>
              <div className="text-sm text-muted-foreground">Per 2-Hour Session</div>
            </div>
            <div className="bg-card p-4 rounded-xl text-center hover-elevate">
              <div className="text-3xl font-heading font-bold text-primary">7</div>
              <div className="text-sm text-muted-foreground">Days a Week</div>
            </div>
            <div className="bg-card p-4 rounded-xl text-center hover-elevate">
              <div className="text-3xl font-heading font-bold text-primary">All</div>
              <div className="text-sm text-muted-foreground">Equipment Provided</div>
              <div className="text-xs text-muted-foreground/80 mt-1">(for beginners)</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}