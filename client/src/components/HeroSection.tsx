import wpaLogo from "@assets/WPA LOGO - World Pickleball Association_1761357169830.png";

export default function HeroSection() {
  return (
    <section className="py-16 md:py-24 px-4" data-testid="section-hero">
      <div className="max-w-6xl mx-auto text-center">
        <img 
          src={wpaLogo} 
          alt="World Pickleball Association Logo" 
          className="w-48 md:w-64 mx-auto mb-8"
          data-testid="img-wpa-logo"
        />
        <h1 className="text-3xl md:text-4xl lg:text-5xl font-heading font-bold text-foreground mb-4" data-testid="text-club-name">
          North Shore Pickleball Club
        </h1>
        <p className="text-lg md:text-xl text-muted-foreground font-medium" data-testid="text-affiliation">
          Proudly Affiliated with the World Pickleball Association (WPA)
        </p>
      </div>
    </section>
  );
}
