import ComingSoonBanner from "@/components/ComingSoonBanner";
import HeroSection from "@/components/HeroSection";
import LocationScheduleSpotlight from "@/components/LocationScheduleSpotlight";
import ClubFeaturesSection from "@/components/ClubFeaturesSection";
import CoachingCertification from "@/components/CoachingCertification";
import FeaturedArticleSection from "@/components/FeaturedArticleSection";
import Footer from "@/components/Footer";
import SchemaMarkup from "@/components/SchemaMarkup";
import { ChevronRight } from "lucide-react";

export default function Home() {
  return (
    <>
      <SchemaMarkup />
      <a href="#main-content" className="skip-link sr-only focus:not-sr-only focus:absolute focus:top-4 focus:left-4 focus:z-50 focus:px-4 focus:py-2 focus:bg-primary focus:text-primary-foreground focus:rounded-md">
        Skip to main content
      </a>
      <div className="min-h-screen bg-background">
      <ComingSoonBanner />
      <HeroSection />
      <main id="main-content">
      <div className="pb-1 px-4 bg-background">
        <div className="max-w-6xl mx-auto">
          <div className="grid lg:grid-cols-2 gap-8 lg:gap-12">
            <div className="text-center">
              <span className="text-accent font-bold text-lg drop-shadow-[0_2px_3px_rgba(0,0,0,0.4)]" style={{
                textShadow: '1px 1px 2px rgba(0,0,0,0.5), -1px -1px 2px rgba(0,0,0,0.3)'
              }}>Open Daily</span>
            </div>
            <div className="text-center">
              <span className="text-accent font-bold text-lg drop-shadow-[0_2px_3px_rgba(0,0,0,0.4)]" style={{
                textShadow: '1px 1px 2px rgba(0,0,0,0.5), -1px -1px 2px rgba(0,0,0,0.3)'
              }}>All Levels Welcome</span>
            </div>
          </div>
        </div>
      </div>
      <LocationScheduleSpotlight />
      <ClubFeaturesSection />
      <CoachingCertification />
      <FeaturedArticleSection />
      </main>
      <Footer />
      </div>
    </>
  );
}