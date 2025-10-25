import wpaLogo from "@assets/WPA LOGO - World Pickleball Association_1761357169830.png";
import { ChevronRight } from "lucide-react";

export default function HeroSection() {
  return (
    <section className="pt-24 pb-0 px-4 bg-gradient-to-br from-background via-muted/20 to-background relative overflow-hidden" data-testid="section-hero">
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-primary/5 via-transparent to-transparent pointer-events-none" />
      
      <div className="max-w-6xl mx-auto">
        <div className="flex flex-col lg:flex-row items-center gap-8 lg:gap-12">
          <div className="flex-1 text-center lg:text-left animate-fade-in">
            <img 
              src={wpaLogo} 
              alt="World Pickleball Association Logo" 
              className="w-40 md:w-48 lg:w-56 mx-auto lg:mx-0 mb-6 animate-slide-up"
              data-testid="img-wpa-logo"
            />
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
            
            <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start animate-slide-up" 
                 style={{ animationDelay: '0.6s' }}>
              <div className="inline-flex items-center gap-2 text-accent font-bold text-lg">
                <ChevronRight className="w-5 h-5 drop-shadow-[0_1px_2px_rgba(0,0,0,0.5)]" />
                <span className="drop-shadow-[0_2px_3px_rgba(0,0,0,0.4)]" style={{
                  textShadow: '1px 1px 2px rgba(0,0,0,0.5), -1px -1px 2px rgba(0,0,0,0.3)'
                }}>Open Daily</span>
              </div>
              <div className="inline-flex items-center gap-2 text-accent font-bold text-lg">
                <ChevronRight className="w-5 h-5 drop-shadow-[0_1px_2px_rgba(0,0,0,0.5)]" />
                <span className="drop-shadow-[0_2px_3px_rgba(0,0,0,0.4)]" style={{
                  textShadow: '1px 1px 2px rgba(0,0,0,0.5), -1px -1px 2px rgba(0,0,0,0.3)'
                }}>All Levels Welcome</span>
              </div>
            </div>
          </div>
          
          <div className="flex-1 grid grid-cols-2 gap-4 max-w-md animate-fade-in" style={{ animationDelay: '0.8s' }}>
            <div className="bg-card p-4 rounded-xl text-center hover-elevate">
              <div className="text-3xl font-heading font-bold text-primary">4</div>
              <div className="text-sm text-muted-foreground">Courts Available</div>
            </div>
            <div className="bg-card p-4 rounded-xl text-center hover-elevate">
              <div className="text-3xl font-heading font-bold text-primary">$20</div>
              <div className="text-sm text-muted-foreground">Per Session</div>
            </div>
            <div className="bg-card p-4 rounded-xl text-center hover-elevate">
              <div className="text-3xl font-heading font-bold text-primary">7</div>
              <div className="text-sm text-muted-foreground">Days a Week</div>
            </div>
            <div className="bg-card p-4 rounded-xl text-center hover-elevate">
              <div className="text-3xl font-heading font-bold text-primary">All</div>
              <div className="text-sm text-muted-foreground">Equipment Provided</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}