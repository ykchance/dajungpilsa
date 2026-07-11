import { useState } from "react";
import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "@/components/ui/carousel";
import { LectureDetailModal } from "@/components/LectureDetailModal";
import programsSlide1 from "@/assets/programs-slide-1-enhanced.jpg";
import programsSlide2 from "@/assets/programs-slide-2-enhanced.jpg";

const carouselImages = [
  {
    src: programsSlide1,
    alt: "테이블을 중심으로 둘러앉아 필사하는 모임 장면"
  },
  {
    src: programsSlide2,
    alt: "종이등 조명 아래 함께 글을 쓰는 시간"
  }
];

const programs = [
  {
    title: "나에게 다정필사 모임",
    description: "매월 함께 모여 오늘의 문장을 쓰고 나누는 시간. 깊이 있는 필사와 자기 탐색을 경험합니다.",
    format: "매일 온라인 필사 + 오프라인 모임 (선택)",
    formatNote: "진행 장소: 동네책방 너의 작업실",
    forWhom: "손글씨와 마음 돌봄에 관심 있는 누구나",
    feeling: "고요함 속에서 나를 만나는 시간"
  },
  {
    title: "외부 강연 및 협업",
    description: "도서관, 서점, 기업, 학교 등에서 다정필사의 철학과 방법을 나눕니다.",
    format: "맞춤 진행",
    forWhom: "기관, 단체, 기업",
    feeling: "조직과 공동체에 다정함을 더하는 시간"
  }
];

export const ProgramsSection = () => {
  const [isLectureModalOpen, setIsLectureModalOpen] = useState(false);

  return (
    <section id="programs" className="py-24 md:py-32 bg-background">
      <div className="container mx-auto px-6">
        <div className="max-w-5xl mx-auto">
          {/* Section Title */}
          <div className="text-center mb-16 md:mb-24">
            <p className="text-accent text-sm tracking-widest uppercase mb-4">Programs</p>
            <h2 className="font-serif text-2xl md:text-3xl lg:text-4xl text-foreground">
              함께 쓰는 시간들
            </h2>
          </div>

          {/* Featured Carousel */}
          <div className="mb-16 md:mb-24">
            <Carousel
              opts={{
                align: "start",
                loop: true,
              }}
              className="w-full"
            >
              <CarouselContent>
                {carouselImages.map((image, index) => (
                  <CarouselItem key={index}>
                    <div className="overflow-hidden rounded-lg shadow-lg">
                      <img 
                        src={image.src} 
                        alt={image.alt} 
                        className="w-full aspect-[4/3] object-cover"
                      />
                    </div>
                  </CarouselItem>
                ))}
              </CarouselContent>
              <CarouselPrevious className="left-4 bg-background/80 hover:bg-background border-border/50" />
              <CarouselNext className="right-4 bg-background/80 hover:bg-background border-border/50" />
            </Carousel>
          </div>

          {/* Program Cards */}
          <div className="grid md:grid-cols-3 gap-8">
            {programs.map((program, index) => (
              <div 
                key={index}
                className="bg-paper rounded-xl p-8 border border-border/50 flex flex-col h-full"
              >
                <h3 className="font-serif text-xl text-foreground mb-4">
                  {program.title}
                </h3>
                <p className="text-muted-foreground text-sm leading-relaxed mb-6 flex-grow">
                  {program.description}
                </p>
                
                <div className="space-y-3 text-sm border-t border-border/50 pt-6">
                  <div>
                    <span className="text-accent text-xs uppercase tracking-wider">진행 방식</span>
                    <p className="text-foreground/80 mt-1">{program.format}</p>
                    {program.formatNote && (
                      <p className="text-muted-foreground/70 mt-1 text-xs">{program.formatNote}</p>
                    )}
                  </div>
                  <div>
                    <span className="text-accent text-xs uppercase tracking-wider">대상</span>
                    <p className="text-foreground/80 mt-1">{program.forWhom}</p>
                  </div>
                  <div>
                    <span className="text-accent text-xs uppercase tracking-wider">이런 느낌</span>
                    <p className="text-foreground/80 mt-1 italic">"{program.feeling}"</p>
                  </div>
                </div>

                {index === 0 ? (
                  <Button variant="gentle" size="sm" className="mt-6 w-full" asChild>
                    <Link to="/dajeong-pilsa">
                      나에게 다정필사 모임참여
                    </Link>
                  </Button>
                ) : (
                  <Button 
                    variant="gentle" 
                    size="sm" 
                    className="mt-6 w-full"
                    onClick={() => setIsLectureModalOpen(true)}
                  >
                    자세히 보기
                  </Button>
                )}
              </div>
            ))}
          </div>
        </div>
      </div>

      <LectureDetailModal 
        open={isLectureModalOpen} 
        onOpenChange={setIsLectureModalOpen} 
      />
    </section>
  );
};
