import { Sparkles } from "lucide-react";

export default function ComingSoonBanner() {
  return (
    <div className="fixed top-0 left-0 right-0 z-50 bg-gradient-to-r from-primary via-accent to-primary bg-[length:200%_100%] animate-gradient text-white py-4 px-4 shadow-lg" data-testid="banner-coming-soon" role="banner" aria-label="Site announcement banner">
      <div className="max-w-6xl mx-auto flex items-center justify-center gap-3">
        <Sparkles className="w-5 h-5 md:w-6 md:h-6 animate-sparkle text-accent-foreground" aria-hidden="true" />
        <p className="text-base md:text-lg font-heading font-bold tracking-wide">
          Welcome To North Shore Pickleball Club
        </p>
        <Sparkles className="w-5 h-5 md:w-6 md:h-6 animate-sparkle text-accent-foreground" style={{ animationDelay: '1s' }} />
      </div>
    </div>
  );
}