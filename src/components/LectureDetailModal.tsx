import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "@/components/ui/carousel";
import { Mail, Instagram } from "lucide-react";

// Library slides
import librarySlide1 from "@/assets/library-slide-1.jpg";
import librarySlide2 from "@/assets/library-slide-2.jpg";
import librarySlide3 from "@/assets/library-slide-3.jpg";

// Starfield slides
import starfieldSlide1 from "@/assets/starfield-slide-1.jpg";
import starfieldSlide2 from "@/assets/starfield-slide-2.jpg";

// School slides
import schoolSlide1 from "@/assets/school-slide-1.jpg";
import schoolSlide2 from "@/assets/school-slide-2.jpg";

interface LectureDetailModalProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
}

const slideGroups = [
  {
    title: "도서관 필사 프로그램",
    slides: [
      {
        src: librarySlide1,
        alt: "도서관 필사 프로그램 1",
        caption: "조용한 공간에서\n각자의 속도로 문장을 만나던 도서관 필사 시간."
      },
      {
        src: librarySlide2,
        alt: "도서관 필사 프로그램 2",
        caption: "읽고, 고르고, 천천히 옮겨 적으며\n마음의 리듬을 회복하는 한 시간."
      },
      {
        src: librarySlide3,
        alt: "도서관 필사 프로그램 3",
        caption: "필사는 글씨 연습이 아니라\n스스로에게 말을 건네는 연습입니다."
      }
    ]
  },
  {
    title: "스타필드 클라스콕 강의",
    slides: [
      {
        src: starfieldSlide1,
        alt: "스타필드 클라스콕 공간",
        caption: "일상 속 열린 공간에서\n누구나 편안하게 시작하는 필사."
      },
      {
        src: starfieldSlide2,
        alt: "스타필드 클라스콕 포스터",
        caption: "스타필드 클라스콕과 함께한\n나에게 다정해지는 기록의 시간."
      }
    ]
  },
  {
    title: "초등 필사동아리 '사각사각'",
    slides: [
      {
        src: schoolSlide1,
        alt: "초등 필사동아리 교실",
        caption: "아이들이 자신의 언어로\n하루를 기록하는 시간."
      },
      {
        src: schoolSlide2,
        alt: "초등 필사동아리 활동",
        caption: "사각사각,\n마음이 자라는 소리."
      }
    ]
  }
];

export const LectureDetailModal = ({ open, onOpenChange }: LectureDetailModalProps) => {

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-4xl max-h-[90vh] overflow-y-auto bg-background border-border/50">
        <DialogHeader>
          <DialogTitle className="font-serif text-2xl text-foreground text-center">
            외부 강연 및 협업
          </DialogTitle>
        </DialogHeader>
        
        <div className="space-y-12 py-6">
          {/* Section Intro */}
          <div className="text-center px-4">
            <p className="text-foreground/80 leading-relaxed whitespace-pre-line">
              문장을 통해 자신을 만나는 시간.{"\n"}
              도서관, 문화공간, 학교에서{"\n"}
              나에게 다정한 기록의 시간을 함께 만들어갑니다.
            </p>
          </div>

          {/* Slide Groups */}
          {slideGroups.map((group, groupIndex) => (
            <div key={groupIndex} className="space-y-4">
              <h3 className="font-serif text-lg text-foreground text-center border-b border-border/30 pb-2 mx-8">
                {group.title}
              </h3>
              
              <Carousel
                opts={{
                  align: "start",
                  loop: true,
                }}
                className="w-full"
              >
                <CarouselContent>
                  {group.slides.map((slide, slideIndex) => (
                    <CarouselItem key={slideIndex}>
                      <div className="space-y-4 px-2">
                        <div className="overflow-hidden rounded-lg shadow-lg">
                          <img 
                            src={slide.src} 
                            alt={slide.alt} 
                            className="w-full aspect-[4/3] object-cover"
                          />
                        </div>
                        <p className="text-center text-muted-foreground text-sm leading-relaxed whitespace-pre-line px-4">
                          {slide.caption}
                        </p>
                      </div>
                    </CarouselItem>
                  ))}
                </CarouselContent>
                <CarouselPrevious className="left-2 bg-background/80 hover:bg-background border-border/50" />
                <CarouselNext className="right-2 bg-background/80 hover:bg-background border-border/50" />
              </Carousel>
            </div>
          ))}

          {/* Contact Section - Always Visible */}
          <div className="text-center pt-8 border-t border-border/20 mx-8">
            <p className="text-foreground/80 text-sm leading-relaxed mb-8 whitespace-pre-line">
              외부 강연 및 협업에 관한 이야기는{"\n"}
              아래 채널로 편하게 연락 주세요.
            </p>
            
            <div className="space-y-4 mb-8">
              <a 
                href="mailto:hitom7@naver.com"
                className="flex items-center justify-center gap-3 text-foreground/80 hover:text-foreground transition-colors"
              >
                <Mail className="w-5 h-5 text-accent" />
                <span className="text-sm">이메일 | hitom7@naver.com</span>
              </a>
              
              <a 
                href="https://www.instagram.com/dajungpilsa_barbie"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-center gap-3 text-foreground/80 hover:text-foreground transition-colors"
              >
                <Instagram className="w-5 h-5 text-accent" />
                <span className="text-sm">인스타그램 | @dajungpilsa_barbie</span>
              </a>
            </div>

            <p className="text-muted-foreground/60 text-xs">
              일정과 내용에 따라 천천히 답드리고 있어요.
            </p>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
};
