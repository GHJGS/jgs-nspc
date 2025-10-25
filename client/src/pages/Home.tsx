import ComingSoonBanner from "@/components/ComingSoonBanner";
import HeroSection from "@/components/HeroSection";
import ClubDetailsSection from "@/components/ClubDetailsSection";
import CoachingSection from "@/components/CoachingSection";
import FeaturedArticle from "@/components/FeaturedArticle";
import NewsletterSignup from "@/components/NewsletterSignup";

export default function Home() {
  return (
    <div className="min-h-screen bg-background">
      <ComingSoonBanner />
      <HeroSection />
      <ClubDetailsSection />
      <CoachingSection />
      <FeaturedArticle />
      <NewsletterSignup />
      
      <footer className="bg-card border-t border-card-border py-8 px-4">
        <div className="max-w-6xl mx-auto text-center">
          <p className="text-sm text-muted-foreground">
            © 2025 North Shore Pickleball Club. Affiliated with the World Pickleball Association (WPA).
          </p>
          <p className="text-sm text-muted-foreground mt-2">
            161 Warrimoo Avenue, St Ives Chase, Sydney, NSW 2075, Australia
          </p>
        </div>
      </footer>
    </div>
  );
}
