import { MapPin, Clock, Calendar, Phone, ChevronRight } from "lucide-react";
import { Button } from "@/components/ui/button";

export default function LocationScheduleSpotlight() {
  return (
    <section className="py-16 px-4 bg-secondary text-secondary-foreground" data-testid="section-spotlight">
      <div className="max-w-6xl mx-auto">
        <div className="grid lg:grid-cols-2 gap-8 lg:gap-12 mb-8">
          <div className="text-center lg:text-left">
            <div className="inline-flex items-center gap-2 text-accent font-bold text-lg">
              <ChevronRight className="w-5 h-5 drop-shadow-[0_1px_2px_rgba(0,0,0,0.5)]" />
              <span className="drop-shadow-[0_2px_3px_rgba(0,0,0,0.4)]" style={{
                textShadow: '1px 1px 2px rgba(0,0,0,0.5), -1px -1px 2px rgba(0,0,0,0.3)'
              }}>Open Daily</span>
            </div>
          </div>
          <div className="text-center lg:text-left">
            <div className="inline-flex items-center gap-2 text-accent font-bold text-lg">
              <ChevronRight className="w-5 h-5 drop-shadow-[0_1px_2px_rgba(0,0,0,0.5)]" />
              <span className="drop-shadow-[0_2px_3px_rgba(0,0,0,0.4)]" style={{
                textShadow: '1px 1px 2px rgba(0,0,0,0.5), -1px -1px 2px rgba(0,0,0,0.3)'
              }}>All Levels Welcome</span>
            </div>
          </div>
        </div>

        <div className="grid lg:grid-cols-2 gap-8 lg:gap-12">
          {/* Location Block */}
          <div className="animate-slide-up text-center">
            <div className="flex flex-col items-center mb-6">
              <div className="p-3 bg-accent rounded-full mb-4">
                <MapPin className="w-8 h-8 text-accent-foreground" />
              </div>
              <h2 className="text-2xl md:text-3xl font-heading font-bold mb-4">Find Us Here</h2>
              <div className="space-y-2">
                <p className="text-xl font-medium">Warrimoo Oval Tennis & Pickleball Courts</p>
                <p className="text-lg opacity-90">161 Warrimoo Avenue</p>
                <p className="text-lg opacity-90">St Ives Chase, Sydney NSW 2075</p>
              </div>
              <div className="mt-6 space-y-3">
                <a href="tel:0490109334" 
                   className="inline-flex items-center gap-2 text-accent font-semibold hover:underline"
                   data-testid="link-phone-spotlight">
                  <Phone className="w-5 h-5" />
                  <span className="text-lg">0490 109 334</span>
                </a>
                <p className="text-sm opacity-80">Call or text John Gill to book</p>
              </div>
            </div>
          </div>

          {/* Schedule Block */}
          <div className="animate-slide-up text-center" style={{ animationDelay: '0.2s' }}>
            <div className="flex flex-col items-center mb-6">
              <div className="p-3 bg-accent rounded-full mb-4">
                <Calendar className="w-8 h-8 text-accent-foreground" />
              </div>
              <h2 className="text-2xl md:text-3xl font-heading font-bold mb-4">Play Times Daily</h2>
              <div className="grid grid-cols-3 gap-4 mb-6">
                <div className="text-center">
                  <Clock className="w-6 h-6 mx-auto mb-2 text-accent" />
                  <p className="font-bold text-lg">Morning</p>
                  <p className="text-sm opacity-90">8am-12pm</p>
                </div>
                <div className="text-center">
                  <Clock className="w-6 h-6 mx-auto mb-2 text-accent" />
                  <p className="font-bold text-lg">Afternoon</p>
                  <p className="text-sm opacity-90">5-7pm</p>
                </div>
                <div className="text-center">
                  <Clock className="w-6 h-6 mx-auto mb-2 text-accent" />
                  <p className="font-bold text-lg">Evening</p>
                  <p className="text-sm opacity-90">7-9pm</p>
                </div>
              </div>
              <Button 
                size="lg" 
                className="bg-accent text-accent-foreground hover:bg-accent/90 font-bold cursor-default"
                data-testid="button-book-now"
                style={{ cursor: 'default' }}
              >
                Call or Text to Book Your Spot
              </Button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}