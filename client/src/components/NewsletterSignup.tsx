import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Bell, CheckCircle2 } from "lucide-react";
import { useState } from "react";

export default function NewsletterSignup() {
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
    <section className="py-12 md:py-16 lg:py-20 px-4" data-testid="section-newsletter">
      <div className="max-w-4xl mx-auto text-center">
        <Bell className="w-12 h-12 md:w-16 md:h-16 text-primary mx-auto mb-4" />
        <h2 className="text-2xl md:text-3xl lg:text-4xl font-heading font-bold text-foreground mb-4">
          Stay Connected
        </h2>
        <p className="text-lg text-muted-foreground mb-8 max-w-2xl mx-auto">
          Check back soon for exciting updates!
        </p>

        <Card className="p-6 md:p-8 mb-8">
          <h3 className="text-xl font-heading font-semibold text-foreground mb-4">
            Coming Soon to the Website:
          </h3>
          <ul className="space-y-3 text-left max-w-md mx-auto">
            <li className="flex items-center gap-3">
              <CheckCircle2 className="w-5 h-5 text-accent flex-shrink-0" />
              <span className="text-foreground">Online registration</span>
            </li>
            <li className="flex items-center gap-3">
              <CheckCircle2 className="w-5 h-5 text-accent flex-shrink-0" />
              <span className="text-foreground">Tournament updates</span>
            </li>
            <li className="flex items-center gap-3">
              <CheckCircle2 className="w-5 h-5 text-accent flex-shrink-0" />
              <span className="text-foreground">Member news & events</span>
            </li>
          </ul>
        </Card>

        <div className="max-w-md mx-auto">
          <p className="text-sm font-semibold text-foreground mb-3">
            Join our mailing list for updates:
          </p>
          {subscribed ? (
            <div className="bg-accent/10 border border-accent text-accent-foreground px-4 py-3 rounded-lg flex items-center justify-center gap-2">
              <CheckCircle2 className="w-5 h-5" />
              <span className="font-medium">Thanks for subscribing!</span>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="flex flex-col sm:flex-row gap-3">
              <Input
                type="email"
                placeholder="your.email@example.com"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
                className="flex-1"
                data-testid="input-email"
              />
              <Button 
                type="submit" 
                variant="default"
                data-testid="button-subscribe"
                className="hover-elevate active-elevate-2"
              >
                Subscribe
              </Button>
            </form>
          )}
        </div>
      </div>
    </section>
  );
}
