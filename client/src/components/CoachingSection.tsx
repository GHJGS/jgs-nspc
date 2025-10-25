import { Card } from "@/components/ui/card";
import { GraduationCap, Youtube, CheckCircle2 } from "lucide-react";
import { Button } from "@/components/ui/button";

export default function CoachingSection() {
  return (
    <section className="py-12 md:py-16 lg:py-20 px-4" data-testid="section-coaching">
      <div className="max-w-4xl mx-auto">
        <div className="text-center mb-8">
          <GraduationCap className="w-12 h-12 md:w-16 md:h-16 text-primary mx-auto mb-4" />
          <h2 className="text-2xl md:text-3xl lg:text-4xl font-heading font-bold text-foreground mb-4">
            Coaching & Certifications
          </h2>
        </div>

        <Card className="p-6 md:p-8">
          <div className="space-y-4">
            <div className="flex items-start gap-3">
              <CheckCircle2 className="w-6 h-6 text-accent flex-shrink-0 mt-1" />
              <div>
                <p className="text-foreground leading-relaxed">
                  <span className="font-semibold">Private and group coaching</span> available with Certified Coach & WPA President{" "}
                  <span className="font-semibold text-primary">John Gill</span>
                </p>
              </div>
            </div>

            <div className="flex items-start gap-3">
              <CheckCircle2 className="w-6 h-6 text-accent flex-shrink-0 mt-1" />
              <div>
                <p className="text-foreground leading-relaxed">
                  <span className="font-semibold">WPA Instructor Certification Course</span> also offered
                </p>
              </div>
            </div>

            <div className="mt-6 pt-6 border-t border-border">
              <div className="flex items-center gap-3 mb-3">
                <Youtube className="w-6 h-6 text-destructive" />
                <p className="font-semibold text-foreground">Learn more from Coach John Gill:</p>
              </div>
              <Button 
                variant="outline" 
                asChild
                data-testid="button-youtube"
                className="hover-elevate active-elevate-2"
              >
                <a 
                  href="https://www.youtube.com/@AussieJohnG" 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2"
                >
                  <Youtube className="w-4 h-4" />
                  Visit YouTube Channel
                </a>
              </Button>
            </div>
          </div>
        </Card>
      </div>
    </section>
  );
}
