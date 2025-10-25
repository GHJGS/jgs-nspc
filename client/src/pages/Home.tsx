import ComingSoonBanner from "@/components/ComingSoonBanner";
import HeroSection from "@/components/HeroSection";
import LocationScheduleSpotlight from "@/components/LocationScheduleSpotlight";
import ClubFeaturesSection from "@/components/ClubFeaturesSection";
import CoachingCertification from "@/components/CoachingCertification";
import FeaturedArticleSection from "@/components/FeaturedArticleSection";
import Footer from "@/components/Footer";
import { ChevronRight } from "lucide-react";

export default function Home() {
  return (
    <div className="min-h-screen bg-background">
      <ComingSoonBanner />
      <HeroSection />
      <div className="pb-2 px-4 bg-background">
        <div className="max-w-6xl mx-auto">
          <div className="grid lg:grid-cols-2 gap-8 lg:gap-12">
            <div className="text-center">
              <div className="inline-flex items-center gap-2 text-accent font-bold text-lg">
                <ChevronRight className="w-5 h-5 drop-shadow-[0_1px_2px_rgba(0,0,0,0.5)]" />
                <span className="drop-shadow-[0_2px_3px_rgba(0,0,0,0.4)]" style={{
                  textShadow: '1px 1px 2px rgba(0,0,0,0.5), -1px -1px 2px rgba(0,0,0,0.3)'
                }}>Open Daily</span>
              </div>
            </div>
            <div className="text-center">
              <div className="inline-flex items-center gap-2 text-accent font-bold text-lg">
                <ChevronRight className="w-5 h-5 drop-shadow-[0_1px_2px_rgba(0,0,0,0.5)]" />
                <span className="drop-shadow-[0_2px_3px_rgba(0,0,0,0.4)]" style={{
                  textShadow: '1px 1px 2px rgba(0,0,0,0.5), -1px -1px 2px rgba(0,0,0,0.3)'
                }}>All Levels Welcome</span>
              </div>
            </div>
          </div>
        </div>
      </div>
      <LocationScheduleSpotlight />
      <ClubFeaturesSection />
      <CoachingCertification />
      <FeaturedArticleSection />
      <Footer />
    </div>
  );
}