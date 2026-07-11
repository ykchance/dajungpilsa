export const Footer = () => {
  return (
    <footer className="bg-paper py-16 border-t border-border/50">
      <div className="container mx-auto px-6 text-center">
        <p className="font-serif text-lg md:text-xl text-foreground/80 mb-8 leading-relaxed">
          "다정함은 연습이고, 우리는 서로의 문장입니다."
        </p>
        
        <div className="flex flex-col md:flex-row items-center justify-center gap-4 md:gap-8 text-sm text-muted-foreground mb-8">
          <a href="#about" className="hover:text-foreground transition-colors">소개</a>
          <a href="#programs" className="hover:text-foreground transition-colors">프로그램</a>
          <a href="https://www.instagram.com/dajungpilsa_barbie" target="_blank" rel="noopener noreferrer" className="hover:text-foreground transition-colors">인스타그램 @dajungpilsa_barbie</a>
        </div>
        
        <p className="font-serif text-foreground/70 text-sm">
          나에게 다정필사
        </p>
        <p className="text-xs text-muted-foreground mt-3">
          © 2024–2026. All rights reserved.
        </p>
      </div>
    </footer>
  );
};
