import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { GraduationCap, Youtube, Award, ArrowRight } from "lucide-react";

export default function CoachingCertification() {
  return (
    <section className="py-16 md:py-20 px-4" data-testid="section-coaching">
      <div className="max-w-6xl mx-auto">
        <div className="grid lg:grid-cols-2 gap-8 lg:gap-12 items-center">
          <div className="animate-slide-up md:text-left text-center">
            <GraduationCap className="w-12 h-12 text-primary mb-4 md:mx-0 mx-auto" aria-hidden="true" />
            <h2 className="text-3xl md:text-4xl font-heading font-bold mb-4">
              Learn from the <span className="text-primary">Best</span>
            </h2>
            <p className="text-lg text-muted-foreground mb-6">
              Train with WPA President & Certified Coach John Gill
            </p>
            
            <div className="space-y-4">
              <Card className="p-4 border-l-4 border-l-primary">
                <div className="flex items-center gap-3 md:justify-start justify-center">
                  <Award className="w-6 h-6 text-accent flex-shrink-0" aria-hidden="true" />
                  <div className="md:text-left text-center">
                    <p className="font-semibold">Private & Group Coaching</p>
                    <p className="text-sm text-muted-foreground">Tailored sessions for all skill levels</p>
                  </div>
                </div>
              </Card>
              
              <Card className="p-4 border-l-4 border-l-primary">
                <div className="flex items-center gap-3 md:justify-start justify-center">
                  <Award className="w-6 h-6 text-accent flex-shrink-0" aria-hidden="true" />
                  <div className="md:text-left text-center">
                    <p className="font-semibold">WPA Instructor Certification</p>
                    <p className="text-sm text-muted-foreground">Become a certified pickleball instructor</p>
                  </div>
                </div>
              </Card>
            </div>

            <div className="mt-8 flex flex-col sm:flex-row gap-4 md:justify-start justify-center">
              <Button 
                variant="default" 
                size="lg"
                asChild
                data-testid="button-youtube-coaching"
                className="hover-elevate active-elevate-2"
              >
                <a 
                  href="https://www.youtube.com/@AussieJohnG" 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2"
                >
                  <Youtube className="w-5 h-5" aria-hidden="true" />
                  Watch Training Videos
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </a>
              </Button>
              
              <Button 
                variant="outline" 
                size="lg"
                data-testid="button-book-coaching"
                className="hover-elevate active-elevate-2 cursor-default"
                style={{ cursor: 'default' }}
              >
                Call or Text to Book Coaching
              </Button>
            </div>
          </div>

          <div className="relative animate-fade-in" style={{ animationDelay: '0.4s' }}>
            <a 
              href="https://www.youtube.com/@AussieJohnG" 
              target="_blank" 
              rel="noopener noreferrer"
              className="block group cursor-pointer"
            >
              <div className="bg-gradient-to-br from-primary/10 to-accent/10 rounded-2xl p-8 hover-elevate transition-all duration-300 group-hover:from-primary/15 group-hover:to-accent/15">
                <div className="text-center">
                  <Youtube className="w-20 h-20 text-destructive mx-auto mb-4 group-hover:scale-110 transition-transform duration-300" aria-hidden="true" />
                  <p className="text-2xl font-heading font-bold mb-2">Learn Online</p>
                  <p className="text-muted-foreground mb-4">
                    Free training videos and tips
                  </p>
                  <div className="text-4xl font-heading font-bold text-primary group-hover:text-primary/90">
                    @AussieJohnG
                  </div>
                  <p className="mt-3 text-sm text-primary opacity-0 group-hover:opacity-100 transition-opacity">
                    Click to visit channel →
                  </p>
                </div>
              </div>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}