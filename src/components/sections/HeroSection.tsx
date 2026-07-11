import { Button } from "@/components/ui/button";
import heroImage from "@/assets/hero-handwriting-enhanced.jpg";

export const HeroSection = () => {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* Background Image with Overlay */}
      <div className="absolute inset-0">
        <img 
          src={heroImage} 
          alt="손글씨를 쓰는 손" 
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-background/60" />
      </div>

      {/* Content */}
      <div className="relative z-10 container mx-auto px-6 text-center">
        <div className="max-w-2xl mx-auto">
          <h1
            className="font-serif text-2xl md:text-4xl lg:text-5xl text-foreground leading-loose mb-6 opacity-0 animate-fade-in"
            style={{ animationDelay: "0.2s" }}
          >
            오늘,<br />
            나에게 다정한<br />
            한 줄을 써보세요.
          </h1>
          
          <p 
            className="text-muted-foreground text-sm md:text-base tracking-wide leading-relaxed mb-10 opacity-0 animate-fade-in"
            style={{ animationDelay: "0.5s" }}
          >
            잘 쓰지 않아도 괜찮은 필사 모임입니다.
          </p>
          
          <div 
            className="flex flex-col items-center opacity-0 animate-fade-in"
            style={{ animationDelay: "0.8s" }}
          >
            <Button variant="warm" size="lg" asChild>
              <a href="#programs">함께 쓰기</a>
            </Button>
            
            <p 
              className="text-muted-foreground/60 text-xs mt-6 tracking-wide opacity-0 animate-fade-in"
              style={{ animationDelay: "1.1s" }}
            >
              2024년부터 이어지고 있는 필사 모임입니다.
            </p>
          </div>
        </div>
      </div>

      {/* Scroll Indicator */}
      <div className="absolute bottom-6 left-1/2 -translate-x-1/2 opacity-0 animate-fade-in" style={{ animationDelay: "1.4s" }}>
        <div className="w-px h-10 bg-foreground/20 animate-breathe" />
      </div>
    </section>
  );
};
