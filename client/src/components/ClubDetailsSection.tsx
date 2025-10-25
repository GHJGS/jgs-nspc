import { MapPin, Calendar, Trophy, DollarSign, Mail, Phone } from "lucide-react";
import InfoCard from "./InfoCard";

export default function ClubDetailsSection() {
  return (
    <section className="py-12 md:py-16 lg:py-20 px-4 bg-muted/30" data-testid="section-club-details">
      <div className="max-w-6xl mx-auto">
        <h2 className="text-2xl md:text-3xl lg:text-4xl font-heading font-bold text-center mb-12 text-foreground">
          Club Details & Offerings
        </h2>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 md:gap-8">
          <InfoCard icon={MapPin} title="Location" testId="card-location">
            <p className="font-medium">Warrimoo Oval Tennis & Pickleball Courts</p>
            <p className="text-muted-foreground">161 Warrimoo Avenue, St Ives Chase</p>
            <p className="text-muted-foreground">Sydney, NSW 2075, Australia</p>
          </InfoCard>

          <InfoCard icon={Calendar} title="Schedule" testId="card-schedule">
            <p className="font-semibold mb-2">Recreation Drop-in Play:</p>
            <p className="text-muted-foreground">Monday through Sunday</p>
            <ul className="list-disc list-inside space-y-1 mt-2 text-muted-foreground">
              <li>Mornings: 8–10am, 10am–12pm</li>
              <li>Midday: 5–7pm</li>
              <li>Evening: 7–9pm</li>
            </ul>
          </InfoCard>

          <InfoCard icon={Trophy} title="Court Features" testId="card-features">
            <ul className="space-y-2">
              <li className="flex items-start gap-2">
                <span className="text-accent font-bold">✓</span>
                <span>Nets, balls, and beginner paddles supplied</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-accent font-bold">✓</span>
                <span>Max 4 per court = No waiting</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-accent font-bold">✓</span>
                <span>No partner required</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-accent font-bold">✓</span>
                <span>Separate courts by skill level: Beginner, Intermediate, Advanced, Tournament</span>
              </li>
            </ul>
          </InfoCard>

          <InfoCard icon={DollarSign} title="Pricing" testId="card-pricing">
            <p className="text-2xl font-heading font-bold text-primary mb-2">$20</p>
            <p className="text-muted-foreground">per 2-hour session per person</p>
            <p className="mt-4 font-medium text-accent-foreground bg-accent/10 px-3 py-2 rounded-md inline-block">
              Discounted monthly memberships available
            </p>
          </InfoCard>

          <div className="md:col-span-2">
            <InfoCard icon={Mail} title="Bookings & Enquiries" testId="card-contact">
              <div className="grid md:grid-cols-2 gap-4">
                <div>
                  <div className="flex items-center gap-2 mb-2">
                    <Mail className="w-5 h-5 text-primary" />
                    <span className="font-semibold">Email</span>
                  </div>
                  <a 
                    href="mailto:info@worldpickleballassociation.com" 
                    className="text-primary hover:underline"
                    data-testid="link-email"
                  >
                    info@worldpickleballassociation.com
                  </a>
                </div>
                <div>
                  <div className="flex items-center gap-2 mb-2">
                    <Phone className="w-5 h-5 text-primary" />
                    <span className="font-semibold">SMS/Call</span>
                  </div>
                  <a 
                    href="tel:0490109334" 
                    className="text-primary hover:underline"
                    data-testid="link-phone"
                  >
                    0490 109 334 (John Gill)
                  </a>
                </div>
              </div>
            </InfoCard>
          </div>
        </div>
      </div>
    </section>
  );
}
