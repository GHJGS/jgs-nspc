import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { ExternalLink, Newspaper } from "lucide-react";
import articleImage from "@assets/North Shore Living ARTICLE - Pickleball Fever Hits Primrose Park.png";

export default function FeaturedArticle() {
  const handleArticleClick = () => {
    window.open('https://northsydneyliving.com.au/pickleball-fever-hits-primrose-park/', '_blank', 'noopener,noreferrer');
  };

  return (
    <section className="py-12 md:py-16 lg:py-20 px-4 bg-muted/30" data-testid="section-article">
      <div className="max-w-4xl mx-auto">
        <div className="text-center mb-8">
          <Newspaper className="w-12 h-12 md:w-16 md:h-16 text-primary mx-auto mb-4" aria-hidden="true" />
          <h2 className="text-2xl md:text-3xl lg:text-4xl font-heading font-bold text-foreground mb-4">
            In The News
          </h2>
        </div>

        <Card 
          className="overflow-hidden hover-elevate cursor-pointer focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary" 
          onClick={handleArticleClick}
          onKeyDown={(e) => {
            if (e.key === 'Enter' || e.key === ' ') {
              e.preventDefault();
              handleArticleClick();
            }
          }}
          role="button"
          tabIndex={0}
          aria-label="Read North Shore Living article about pickleball at Primrose Park"
          data-testid="card-article"
        >
          <img 
            src={articleImage} 
            alt="North Shore Living newspaper article headline reading 'Pickleball Fever Hits Primrose Park' with photo of pickleball players" 
            className="w-full h-auto"
            data-testid="img-article"
            width="1200"
            height="630"
            loading="lazy"
          />
        </Card>

        <div className="text-center mt-6">
          <Button 
            variant="default" 
            size="lg"
            onClick={handleArticleClick}
            data-testid="button-read-article"
            className="hover-elevate active-elevate-2 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
            aria-label="Read full article: Pickleball Fever Hits Primrose Park"
          >
            <ExternalLink className="w-4 h-4 mr-2" aria-hidden="true" />
            Read the Article – Pickleball Fever Hits Primrose Park
          </Button>
        </div>
      </div>
    </section>
  );
}
