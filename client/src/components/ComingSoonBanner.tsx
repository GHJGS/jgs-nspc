import { Sparkles } from "lucide-react";

export default function ComingSoonBanner() {
  return (
    <div className="sticky top-0 z-50 bg-primary text-primary-foreground py-3 px-4 border-b border-primary-border" data-testid="banner-coming-soon">
      <div className="max-w-6xl mx-auto flex items-center justify-center gap-2">
        <Sparkles className="w-5 h-5" />
        <p className="text-sm md:text-base font-heading font-semibold">
          Website Coming Soon — Stay Tuned!
        </p>
        <Sparkles className="w-5 h-5" />
      </div>
    </div>
  );
}
