import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { MapPin, Phone, Mail, Clock, Youtube, Heart } from "lucide-react";
import wpaLogo from "@assets/WPA LOGO - World Pickleball Association.png";
import nspcLogo from "@assets/NSPC LOGO - Footer.png";
import { useState, useEffect } from "react";

export default function Footer() {
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [subscribed, setSubscribed] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    try {
      const response = await fetch('/api/newsletter-signup', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ email, phone: phone.trim() || undefined }),
      });
      
      const data = await response.json();
      
      if (response.ok) {
        setSubscribed(true);
        setTimeout(() => {
          setSubscribed(false);
          setEmail("");
          setPhone("");
        }, 5000);
      } else {
        console.error('Subscription failed:', data.error);
        alert(data.error || 'Failed to subscribe. Please try again.');
      }
    } catch (error) {
      console.error('Newsletter signup error:', error);
      alert('Failed to subscribe. Please try again later.');
    }
  };

  return (
    <footer className="bg-secondary text-secondary-foreground pt-16 pb-8" role="contentinfo" aria-label="Site footer">
      <div className="max-w-6xl mx-auto px-4">
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 lg:gap-12 mb-12">
          {/* Brand & Affiliation Column */}
          <div className="md:text-left text-center">
            <div className="flex items-center gap-4 mb-4 md:justify-start justify-center">
              <a 
                href="https://northshorepickleball.club"
                className="transition-opacity hover:opacity-100 cursor-pointer"
                aria-label="Visit North Shore Pickleball Club website"
              >
                <picture>
                  <source srcSet="/assets/NSPC%20LOGO%20-%20Transparent.webp" type="image/webp" />
                  <img 
                    src={nspcLogo} 
                    alt="North Shore Pickleball Club Logo" 
                    className="h-24 w-auto opacity-90 hover:opacity-100 transition-opacity"
                    width="96"
                    height="96"
                    loading="lazy"
                    decoding="async"
                  />
                </picture>
              </a>
              <a 
                href="https://worldpickleballtournaments.com"
                target="_blank"
                rel="noopener noreferrer"
                className="transition-opacity hover:opacity-100"
                aria-label="Visit World Pickleball Tournaments"
              >
                <picture>
                  <source srcSet="/assets/WPA%20LOGO%20-%20World%20Pickleball%20Association.webp" type="image/webp" />
                  <img 
                    src={wpaLogo} 
                    alt="World Pickleball Association Logo" 
                    className="h-24 w-auto opacity-90 hover:opacity-100 transition-opacity"
                    width="96"
                    height="96"
                    loading="lazy"
                    decoding="async"
                  />
                </picture>
              </a>
            </div>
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
          <div className="md:text-left text-center">
            <h4 className="text-xl font-heading font-bold mb-4">Visit & Play</h4>
            <div className="space-y-3">
              <div className="flex flex-col md:flex-row items-center md:items-start gap-2 md:gap-3">
                <MapPin className="w-5 h-5 text-accent flex-shrink-0" />
                <div className="md:text-left text-center w-full">
                  <p className="font-medium">Regimental Park Pickleball Courts</p>
                  <p className="text-sm opacity-80">22 Lorne Ave</p>
                  <p className="text-sm opacity-80">Killara NSW 2071</p>
                </div>
              </div>
              
              <div className="flex flex-col md:flex-row items-center md:items-start gap-2 md:gap-3">
                <Clock className="w-5 h-5 text-accent flex-shrink-0" />
                <div className="md:text-left text-center w-full">
                  <p className="font-medium">Open Daily</p>
                  <p className="text-sm opacity-80 text-center md:text-left">
                    <span className="md:inline-block md:w-20">Morning:</span> 8am-12pm
                  </p>
                  <p className="text-sm opacity-80 text-center md:text-left">
                    <span className="md:inline-block md:w-20">Afternoon:</span> 5pm-7pm
                  </p>
                  <p className="text-sm opacity-80 text-center md:text-left">
                    <span className="md:inline-block md:w-20">Evening:</span> 7pm-9pm
                  </p>
                </div>
              </div>

              <div className="flex flex-col md:flex-row items-center md:items-start gap-2 md:gap-3">
                <Phone className="w-5 h-5 text-accent flex-shrink-0" />
                <a href="tel:0490109334" className="hover:text-accent transition-colors md:text-left text-center w-full">
                  <p className="font-medium">0490 109 334</p>
                  <p className="text-sm opacity-80">Call or text John Gill</p>
                </a>
              </div>

              <div className="flex flex-col md:flex-row items-center md:items-start gap-2 md:gap-3">
                <Mail className="w-5 h-5 text-accent flex-shrink-0" />
                <a href="mailto:info@northshorepickleballclub.org" className="hover:text-accent transition-colors md:text-left text-center w-full">
                  <p className="text-sm break-all">info@northshorepickleballclub.org</p>
                </a>
              </div>
            </div>
          </div>

          {/* Newsletter Column */}
          <div className="md:text-left text-center">
            <h4 className="text-xl font-heading font-bold mb-4">Stay Updated</h4>
            <p className="text-sm opacity-80 mb-4">
              Get the latest news, tournament updates, and special offers delivered to your inbox.
            </p>
            
            <div className="relative">
              {subscribed ? (
                <div className="bg-accent text-accent-foreground rounded-lg p-8 text-center">
                  <h3 className="text-2xl font-bold mb-2">You're In!</h3>
                  <p className="text-lg mb-1">Welcome to North Shore Pickleball Club</p>
                  <p className="text-sm mt-3 opacity-90">Check your email for confirmation</p>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-3" aria-label="Newsletter subscription form">
                  <label htmlFor="newsletter-email" className="sr-only">
                    Email address for newsletter subscription
                  </label>
                  <Input
                    id="newsletter-email"
                    type="email"
                    placeholder="Enter your email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    required
                    aria-required="true"
                    aria-label="Email address"
                    className="bg-white/10 border-white/20 text-white placeholder:text-white/60 placeholder:italic"
                    data-testid="input-newsletter-email"
                  />
                  <label htmlFor="newsletter-phone" className="sr-only">
                    Phone number for SMS notifications (optional)
                  </label>
                  <Input
                    id="newsletter-phone"
                    type="tel"
                    placeholder="Phone number (optional)"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    aria-label="Phone number (optional)"
                    className="bg-white/10 border-white/20 text-white placeholder:text-white/60 placeholder:italic"
                    data-testid="input-newsletter-phone"
                  />
                  <Button 
                    type="submit" 
                    className="w-full bg-accent hover:bg-accent/90 text-accent-foreground hover-elevate active-elevate-2 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
                    data-testid="button-newsletter-subscribe"
                    aria-label="Subscribe to newsletter"
                  >
                    Subscribe to Newsletter
                  </Button>
                </form>
              )}
            </div>

            <div className="mt-6">
              <a 
                href="https://www.youtube.com/@AussieJohnG"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 text-sm hover:text-accent transition-colors justify-center"
              >
                <Youtube className="w-5 h-5" aria-hidden="true" />
                <span>Watch training videos</span>
              </a>
            </div>
          </div>
        </div>

        {/* Full Website Coming Soon Message */}
        <div className="mt-8 mb-4 -mx-8 px-8 md:-mx-16 md:px-16">
          <p className="text-base md:text-lg text-center opacity-80 italic font-medium animate-gentle-wave">
            Full website launching soon — Stay tuned!
          </p>
          {/* Temporary blank line */}
          <div className="h-4"></div>
        </div>

        {/* Bottom Bar */}
        <div className="pt-8 border-t border-white/10">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4 text-sm opacity-70 text-center md:text-left">
            <p>© 2025 North Shore Pickleball Club. All rights reserved.</p>
            <p className="flex items-center gap-1 justify-center md:justify-start">
              Made with <Heart className="w-4 h-4 text-accent" /> for the pickleball community
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
}