import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { MapPin, Phone, Mail, Clock, Youtube, Heart } from "lucide-react";
import wpaLogo from "@assets/WPA LOGO - World Pickleball Association_1761357169830.png";
import { useState } from "react";

export default function Footer() {
  const [email, setEmail] = useState("");
  const [subscribed, setSubscribed] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    console.log('Newsletter signup:', email);
    setSubscribed(true);
    setTimeout(() => {
      setSubscribed(false);
      setEmail("");
    }, 3000);
  };

  return (
    <footer className="bg-secondary text-secondary-foreground pt-16 pb-8">
      <div className="max-w-6xl mx-auto px-4">
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 lg:gap-12 mb-12">
          {/* Brand & Affiliation Column */}
          <div>
            <img 
              src={wpaLogo} 
              alt="WPA Logo" 
              className="w-32 mb-4 opacity-90"
            />
            <h3 className="text-2xl font-heading font-bold mb-3">
              North Shore Pickleball Club
            </h3>
            <p className="text-sm opacity-80 mb-4">
              Proudly affiliated with the World Pickleball Association (WPA)
            </p>
            <p className="text-sm opacity-70">
              Sydney's premier destination for pickleball enthusiasts of all ages and skill levels.
            </p>
          </div>

          {/* Quick Info Column */}
          <div>
            <h4 className="text-xl font-heading font-bold mb-4">Visit & Play</h4>
            <div className="space-y-3">
              <div className="flex items-start gap-3">
                <MapPin className="w-5 h-5 text-accent flex-shrink-0 mt-0.5" />
                <div>
                  <p className="font-medium">Warrimoo Oval Courts</p>
                  <p className="text-sm opacity-80">161 Warrimoo Avenue</p>
                  <p className="text-sm opacity-80">St Ives Chase NSW 2075</p>
                </div>
              </div>
              
              <div className="flex items-start gap-3">
                <Clock className="w-5 h-5 text-accent flex-shrink-0 mt-0.5" />
                <div>
                  <p className="font-medium">Open Daily</p>
                  <p className="text-sm opacity-80">Morning: 8am-12pm</p>
                  <p className="text-sm opacity-80">Evening: 5pm-9pm</p>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <Phone className="w-5 h-5 text-accent flex-shrink-0 mt-0.5" />
                <a href="tel:0490109334" className="hover:text-accent transition-colors">
                  <p className="font-medium">0490 109 334</p>
                  <p className="text-sm opacity-80">Call or text John Gill</p>
                </a>
              </div>

              <div className="flex items-start gap-3">
                <Mail className="w-5 h-5 text-accent flex-shrink-0 mt-0.5" />
                <a href="mailto:info@worldpickleballassociation.com" className="hover:text-accent transition-colors">
                  <p className="text-sm break-all">info@worldpickleballassociation.com</p>
                </a>
              </div>
            </div>
          </div>

          {/* Newsletter Column */}
          <div>
            <h4 className="text-xl font-heading font-bold mb-4">Stay Updated</h4>
            <p className="text-sm opacity-80 mb-4">
              Get the latest news, tournament updates, and special offers delivered to your inbox.
            </p>
            
            {subscribed ? (
              <div className="bg-accent/20 text-accent px-4 py-3 rounded-lg mb-6">
                <p className="font-semibold text-center">Thanks for subscribing!</p>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-3 mb-6">
                <Input
                  type="email"
                  placeholder="your.email@example.com"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  required
                  className="bg-white/10 border-white/20 text-secondary-foreground placeholder:text-secondary-foreground/60"
                  data-testid="input-footer-email"
                />
                <Button 
                  type="submit" 
                  variant="default"
                  className="w-full bg-accent text-accent-foreground hover:bg-accent/90"
                  data-testid="button-footer-subscribe"
                >
                  Subscribe to Newsletter
                </Button>
              </form>
            )}

            <div className="space-y-2">
              <a 
                href="https://www.youtube.com/@AussieJohnG"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 text-sm hover:text-accent transition-colors"
              >
                <Youtube className="w-5 h-5" />
                <span>Watch training videos</span>
              </a>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="pt-8 border-t border-white/10">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4 text-sm opacity-70">
            <p>© 2025 North Shore Pickleball Club. All rights reserved.</p>
            <p className="flex items-center gap-1">
              Made with <Heart className="w-4 h-4 text-accent" /> for the pickleball community
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
}