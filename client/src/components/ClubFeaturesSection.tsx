import { Trophy, Users, DollarSign, GraduationCap, Zap, Heart } from "lucide-react";
import { Card } from "@/components/ui/card";

export default function ClubFeaturesSection() {
  const features = [
    {
      icon: Trophy,
      title: "All Skill Levels",
      description: "Separate courts for Beginners, Intermediate, Advanced & Tournament players",
      highlight: "Perfect for everyone"
    },
    {
      icon: Users,
      title: "Social Play",
      description: "No partner required! Maximum 4 per court on our 12 courts ensures no waiting time",
      highlight: "Make new friends"
    },
    {
      icon: DollarSign,
      title: "Great Value",
      description: "$20 for 2-hour sessions with all equipment provided",
      highlight: "Monthly memberships available"
    },
    {
      icon: GraduationCap,
      title: "Pro Coaching",
      description: "Learn from WPA President & Certified Coach John Gill",
      highlight: "Group & private lessons"
    },
    {
      icon: Zap,
      title: "Fully Equipped",
      description: "Nets, balls, and paddles supplied for beginners",
      highlight: "Just bring yourself!"
    },
    {
      icon: Heart,
      title: "Experienced Players",
      description: "Wear appropriate sportswear with pickleball or tennis shoes for hard courts",
      highlight: "All Ages Welcome"
    }
  ];

  return (
    <section className="py-16 md:py-20 px-4 bg-gradient-to-b from-background to-muted/30" data-testid="section-features">
      <div className="max-w-6xl mx-auto">
        <h2 className="text-3xl md:text-4xl lg:text-5xl font-heading font-bold text-center mb-4 text-foreground">
          Why Choose <span className="text-primary">North Shore</span>
        </h2>
        <p className="text-lg text-center text-muted-foreground mb-12 max-w-2xl mx-auto">
          Sydney's premier pickleball destination with something for everyone
        </p>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {features.map((feature, index) => (
            <Card 
              key={index} 
              className="p-6 hover-elevate active-elevate-2 animate-slide-up border-2 border-border/50 text-center flex flex-col items-center relative"
              style={{ animationDelay: `${index * 0.1}s` }}
              data-testid={`card-feature-${index}`}
            >
              <feature.icon className="w-10 h-10 text-primary mb-4" aria-hidden="true" />
              <h3 className="text-xl font-heading font-bold mb-2">{feature.title}</h3>
              <p className="text-muted-foreground mb-12">{feature.description}</p>
              <p className="text-sm font-semibold bg-accent/20 text-accent-foreground px-3 py-1 rounded-full inline-block absolute bottom-6">
                {feature.highlight}
              </p>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}