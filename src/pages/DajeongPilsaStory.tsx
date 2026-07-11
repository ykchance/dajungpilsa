import { useEffect } from "react";
import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { ArrowLeft } from "lucide-react";
import gatheringImage from "@/assets/dajeong-pilsa-gathering.jpg";

const DajeongPilsaStory = () => {
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  }, []);

  return (
    <div className="min-h-screen bg-background">
      {/* Back Navigation */}
      <div className="container mx-auto px-6 pt-8">
        <Link 
          to="/" 
          className="inline-flex items-center gap-2 text-muted-foreground hover:text-foreground transition-colors text-sm"
        >
          <ArrowLeft className="w-4 h-4" />
          돌아가기
        </Link>
      </div>

      <main className="container mx-auto px-6 py-16 md:py-24">
        <div className="max-w-2xl mx-auto">
          
          {/* Main Quote */}
          <div className="text-center mb-20 md:mb-28">
            <h1 className="font-serif text-xl md:text-2xl lg:text-3xl text-foreground leading-[1.8] md:leading-[1.9]">
              나에게 다정필사는<br />
              글을 잘 쓰는 모임이 아니라,<br />
              나에게 다정해지는 연습을<br />
              함께 이어온 공동체입니다.
            </h1>
          </div>

          {/* Gathering Photo */}
          <div className="mb-20 md:mb-28">
            <img 
              src={gatheringImage} 
              alt="나에게 다정필사 모임 - 조용히 필사하는 시간" 
              className="w-full rounded-lg"
            />
          </div>

          {/* History Section */}
          <div className="mb-16 md:mb-20">
            <div className="text-center">
              <p className="text-foreground/80 leading-[1.8] md:leading-[1.9] text-base md:text-lg">
                2024년 5월,<br />
                동네책방 '너의 작업실'에서 시작된 작은 모임은<br />
                매달 한 달의 리듬으로<br />
                함께 쓰고, 머물고, 돌아보는 시간으로 이어지고 있어요.
              </p>
              <p className="text-foreground/80 leading-[1.8] md:leading-[1.9] text-base md:text-lg mt-6">
                지금도 다정필사의 시간은 계속되고 있습니다.
              </p>
            </div>
          </div>

          {/* Workshop Records Notice */}
          <div className="mb-20 md:mb-28 text-center">
            <p className="text-muted-foreground/70 text-sm leading-relaxed">
              그동안의 워크숍과 기록들은<br />
              이 페이지에 천천히 덧붙여질 예정입니다.
            </p>
          </div>

          {/* CTA Button */}
          <div className="text-center pt-8 border-t border-border/20">
            <p className="text-muted-foreground/70 text-sm mb-8">
              함께하고 싶으시다면
            </p>
            <Button variant="warm" size="lg" asChild>
              <a 
                href="https://forms.gle/tfzkCGbFVG9Lv24y6"
                target="_blank"
                rel="noopener noreferrer"
              >
                나에게 다정필사 모임 참여하기
              </a>
            </Button>
          </div>

        </div>
      </main>
    </div>
  );
};

export default DajeongPilsaStory;
