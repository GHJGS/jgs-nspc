import { Button } from "@/components/ui/button";
import { ExternalLink } from "lucide-react";
import articleImage from "@assets/North Shore Living ARTICLE - Pickleball Fever Hits Primrose Park.png";

export default function FeaturedArticleSection() {
  const handleArticleClick = () => {
    window.open('https://northsydneyliving.com.au/pickleball-fever-hits-primrose-park/', '_blank', 'noopener,noreferrer');
  };

  return (
    <section className="py-16 md:py-20 px-4 bg-gradient-to-b from-muted/30 to-background" data-testid="section-article">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-8">
          <h2 className="text-3xl md:text-4xl font-heading font-bold text-foreground mb-4">
            Featured in <span className="text-primary">North Shore Living</span>
          </h2>
          <p className="text-lg text-muted-foreground">
            Read about the pickleball phenomenon sweeping Sydney
          </p>
        </div>

        <div 
          className="relative group cursor-pointer animate-fade-in rounded-2xl shadow-xl overflow-hidden focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary" 
          onClick={handleArticleClick}
          onKeyDown={(e) => {
            if (e.key === 'Enter' || e.key === ' ') {
              e.preventDefault();
              handleArticleClick();
            }
          }}
          role="button"
          tabIndex={0}
          aria-label="Read North Shore Living article: Pickleball Fever Hits Primrose Park"
        >
          <div className="relative overflow-hidden">
            <img 
              src={articleImage} 
              alt="North Shore Living Article - Pickleball Fever Hits Primrose Park featuring pickleball players at Primrose Park" 
              className="w-full h-auto transition-all duration-500 group-hover:brightness-110"
              data-testid="img-article"
              width="1200"
              height="630"
              loading="lazy"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none" />
            <div className="absolute bottom-0 left-0 right-0 p-6 text-white transform translate-y-full group-hover:translate-y-0 transition-transform duration-500">
              <p className="text-xl md:text-2xl font-heading font-bold mb-2 drop-shadow-lg">Pickleball Fever Hits Primrose Park</p>
              <p className="text-base md:text-lg opacity-90 drop-shadow-md">Click to read the full article</p>
            </div>
          </div>
        </div>

        <div className="text-center mt-8">
          <Button 
            variant="default" 
            size="lg"
            onClick={handleArticleClick}
            data-testid="button-read-article"
            className="hover-elevate active-elevate-2"
          >
                  <ExternalLink className="w-5 h-5 mr-2" aria-hidden="true" />
            Read Full Article
          </Button>
        </div>
      </div>
    </section>
  );
}