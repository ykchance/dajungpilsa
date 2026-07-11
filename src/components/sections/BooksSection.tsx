import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";

const projects = [
  {
    title: "우리는 서로의 문장입니다",
    type: "준비 중인 책",
    description: "우리는 서로의 문장이 되어\n삶을 다정하게 기록하는 이야기를 담고 있습니다.",
    subDescription: "기록과 필사에서 태어난 문장들을\n한 권의 책으로 천천히 엮어가고 있습니다.",
    status: null,
    statusNote: null
  },
  {
    title: "다정필사 스타터 키트",
    type: "기록의 시작 도구",
    description: "다정필사를 하나의 의식으로 시작할 수 있도록\n노트, 스티커, 스탬프, 필기구로 구성된\n기록의 시작 도구입니다.",
    subDescription: null,
    status: "지금은 닫혀 있습니다",
    statusNote: "다정필사의 시간에 맞추어 잠시 열립니다."
  }
];

export const BooksSection = () => {
  return (
    <section id="books" className="py-24 md:py-32 bg-paper">
      <div className="container mx-auto px-6">
        <div className="max-w-4xl mx-auto">
          {/* Section Title */}
          <div className="text-center mb-16 md:mb-24">
            <p className="text-accent text-sm tracking-widest uppercase mb-4">Books & Projects</p>
            <h2 className="font-serif text-2xl md:text-3xl lg:text-4xl text-foreground">
              책과 프로젝트
            </h2>
          </div>

          {/* Project Cards */}
          <div className="space-y-8">
            {projects.map((project, index) => (
              <div 
                key={index}
                className="bg-background rounded-xl p-8 md:p-10 border border-border/30 flex flex-col md:flex-row md:items-start gap-6"
              >
                <div className="md:w-1/4">
                  <span className="text-accent text-xs uppercase tracking-wider">
                    {project.type}
                  </span>
                </div>
                <div className="md:w-3/4">
                  <h3 className="font-serif text-xl md:text-2xl text-foreground mb-3">
                    {project.title}
                  </h3>
                  <p className="text-muted-foreground leading-relaxed whitespace-pre-line">
                    {project.description}
                  </p>
                  {project.subDescription && (
                    <p className="text-muted-foreground/70 text-sm leading-relaxed whitespace-pre-line mt-3">
                      {project.subDescription}
                    </p>
                  )}
                  {project.status && (
                    <div className="mt-6 pt-4 border-t border-border/20">
                      <p className="text-sm text-foreground/80">
                        {project.status}
                      </p>
                      {project.statusNote && (
                        <p className="text-xs text-muted-foreground/60 mt-1">
                          {project.statusNote}
                        </p>
                      )}
                    </div>
                  )}
                </div>
              </div>
            ))}
          </div>

          {/* CTA */}
          <div className="text-center mt-16">
            <p className="text-muted-foreground mb-6">
              소식을 가장 먼저 받아보고 싶으시다면
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button variant="gentle" size="lg" asChild>
                <a 
                  href="https://docs.google.com/forms/d/e/1FAIpQLSfnu8OIrXqW30MESlwkM8FJQt23YdrARhTADqs2GiY4Za1RwA/viewform?usp=sharing&ouid=107436034870868177234"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  다정레터 구독하기
                </a>
              </Button>
              <Button variant="warm" size="lg" asChild>
                <a 
                  href="https://forms.gle/tfzkCGbFVG9Lv24y6"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  나에게 다정필사 참여하기
                </a>
              </Button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
