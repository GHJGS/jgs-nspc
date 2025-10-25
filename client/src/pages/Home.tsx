import ComingSoonBanner from "@/components/ComingSoonBanner";
import HeroSection from "@/components/HeroSection";
import LocationScheduleSpotlight from "@/components/LocationScheduleSpotlight";
import ClubFeaturesSection from "@/components/ClubFeaturesSection";
import CoachingCertification from "@/components/CoachingCertification";
import FeaturedArticleSection from "@/components/FeaturedArticleSection";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <div className="min-h-screen bg-background">
      <ComingSoonBanner />
      <HeroSection />
      <LocationScheduleSpotlight />
      <ClubFeaturesSection />
      <CoachingCertification />
      <FeaturedArticleSection />
      <Footer />
    </div>
  );
}